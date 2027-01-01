---
code: BCS502
subject: Computer Networks
scheme: VTU 2022 Scheme
module: 3
title: The Network Layer
syllabus: Network layer: network layer services, packet switching, IPv4 address, IPv4 datagram, IPv6 datagram. Introduction to routing algorithms; unicast routing protocols: DVR, LSR, PVR; unicast routing protocols: RIP, OSPF, BGP; multicasting routing: MOSPF. (Text: Behrouz A. Forouzan, Data Communications and Networking, 5th edition, chapters 18.1, 18.2, 18.4, 22.2, 20.1 to 20.3, 21.3.2) 
---

# 3.1 Network Layer Services

The network layer is responsible for the **host-to-host** delivery of datagrams. It gives services to the transport layer and receives services from the data-link layer. It is involved in the source host, the destination host and **all the routers** on the path.

1. **Packetizing:** the source host encapsulates the payload from the upper layer in a packet and adds a header with the source and destination addresses and other information. The destination host decapsulates it. The network layer does not change the contents of the payload. Routers may only **fragment** a packet that is too large.
2. **Routing:** finding the **best route** from the source to the destination. The routing protocols run before any communication and fill in the tables.
3. **Forwarding:** the action of a router when a packet arrives at one of its interfaces. The router uses its **forwarding table (routing table)** and a piece of information in the header (the destination address or a label) to find the output interface.

:::fig Forwarding: the destination value selects the output interface
type: draw
size: 460 107
poly 32 36 56 36 56 54 32 54 thin fill=pink
text 44 42.3 "B" center bold size=7.4
poly 56 36 98 36 98 54 56 54 thin fill=blue
text 77 42.5 "data" center size=7
arrow 100 45 140 45 navy
poly 168 68 222 68 222 82 168 82 thin fill=grey
text 195 72.6 "value" center size=6.8
poly 222 68 276 68 276 82 222 82 thin fill=grey
text 249 72.6 "interface" center size=6.8
poly 168 54 222 54 222 68 168 68 thin fill=white
text 195 58.6 "A" center size=6.8
poly 222 54 276 54 276 68 222 68 thin fill=white
text 249 58.6 "1" center size=6.8
poly 168 40 222 40 222 54 168 54 thin fill=pink
text 195 44.6 "B" center size=6.8
poly 222 40 276 40 276 54 222 54 thin fill=pink
text 249 44.6 "2" center size=6.8
poly 168 26 222 26 222 40 168 40 thin fill=white
text 195 30.6 "C" center size=6.8
poly 222 26 276 26 276 40 222 40 thin fill=white
text 249 30.6 "3" center size=6.8
poly 142 7 302 7 302 101 142 101 thin
text 222 86.4 "Forwarding table in the router" center bold size=7
text 222 12.4 "B is found: send through interface 2" center size=6.6
line 302 81 344 81 thin
text 308 84.4 "1" left bold size=7
arrow 302 45 344 45 red
text 308 48.4 "2" left bold size=7
line 302 13 344 13 thin
text 308 16.4 "3" left bold size=7
poly 350 36 374 36 374 54 350 54 thin fill=pink
text 362 42.3 "B" center bold size=7.4
poly 374 36 416 36 416 54 374 54 thin fill=blue
text 395 42.5 "data" center size=7
:::

| Routing | Forwarding |
|---|---|
| Applies strategies and runs protocols to **create the tables** | The **action** for each packet that arrives |
| Concerns the whole network | Local to one router |
| Slow (seconds) | Fast (microseconds), often in hardware |

**Other services**

| Service | In the network layer of the Internet |
|---|---|
| **Error control** | Not really provided, because packets may be fragmented at each router. Only a **header checksum**. ICMP reports errors |
| **Flow control** | Not provided: the receiver does no error control, and the upper layers have buffers and do flow control |
| **Congestion control** | Not implemented. Congestion: the source sends more datagrams than the network or the routers can handle |
| **Quality of service** | Mostly implemented in the upper layers |
| **Security** | IP was designed without security. Today **IPSec** adds it and makes a connection-oriented service |

# 3.2 Packet Switching at the Network Layer

A router is a switch that creates a connection between an input port and an output port. In the network layer only **packet switching** is used, because the unit of data is a packet. There are two approaches.

:::fig Datagram approach and virtual-circuit approach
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

## 3.2.1 Datagram approach: connectionless service

Each packet is an **independent** entity; there is no relationship between packets that belong to the same message. Each packet is routed on the basis of its header: source and destination address. The router uses only the **destination address**; the source address is for an error message if the packet is discarded.

## 3.2.2 Virtual-circuit approach: connection-oriented service

There is a relationship between all packets of a message. Before the datagrams are sent, a **virtual connection** is set up that defines the path. The packet contains the addresses and also a **flow label**, a virtual-circuit identifier. The forwarding is based on the **label**.

Three phases:

1. **Setup:** a **request packet** travels from the source to the destination. Each router assigns an incoming label and fills in three of the four columns of its table. An **acknowledgement packet** comes back and brings the missing outgoing label of the next router.
2. **Data transfer:** all packets follow one another along the path. Each router looks up the label, **changes** it and forwards the packet.
3. **Teardown:** the source sends a **teardown packet**, the destination answers with a **confirmation packet**, and the routers delete the entries.

| Issue | Datagram network | Virtual-circuit network |
|---|---|---|
| Circuit setup | Not needed | Required |
| Addressing | Full source and destination address in each packet | Short VC number |
| State information | Routers hold no state about connections | Table space for each VC |
| Routing | Each packet is routed independently | Route is chosen at setup |
| Effect of a router failure | Only packets in that router are lost | All VCs through it are terminated |
| Quality of service, congestion control | Difficult | Easy, if resources can be reserved in advance |

# 3.3 IPv4 Addresses

An **IPv4 address** is a **32-bit** address that uniquely and universally defines the **connection** of a host or a router to the Internet. It is the address of the connection, not of the host: if the device is moved to another network, the address changes. A device with two connections has two addresses.

- **Address space:** the total number of addresses. With b bits it is 2^{b}. IPv4: 2^{32} = **4 294 967 296** addresses (more than four billion).

| Notation | Example | Use |
|---|---|---|
| **Binary** (base 2) | 10000001 00001011 00001011 11101111 | Each octet is a byte |
| **Dotted-decimal** (base 256) | 129.11.11.239 | Most common; each number is between 0 and 255 |
| **Hexadecimal** (base 16) | 810B0BEF | Network programming |

**Hierarchy:** the address is divided into a **prefix** (n bits, defines the **network**) and a **suffix** (32 − n bits, defines the **connection** of the host to the network). It is like the postal address and the telephone number.

## 3.3.1 Classful addressing

Three fixed-length prefixes were used: n = 8, 16 and 24. The whole address space was divided into **five classes**.

:::fig Classful addressing
type: draw
size: 460 115.9
text 44 87.9 "A" center bold size=7.6
poly 60 83 69.6 83 69.6 98 60 98 thin fill=pink
text 64.8 88.3 "0" center size=6.2
poly 69.6 83 136.8 83 136.8 98 69.6 98 thin fill=blue
text 103.2 88.3 "network (7 bits)" center size=6.2
poly 136.8 83 367.2 83 367.2 98 136.8 98 thin fill=green
text 252 88.3 "host (24 bits)" center size=6.2
text 380 87.9 "1 to 127" left size=6.8
text 44 68.9 "B" center bold size=7.6
poly 60 64 79.2 64 79.2 79 60 79 thin fill=pink
text 69.6 69.3 "10" center size=6.2
poly 79.2 64 213.6 64 213.6 79 79.2 79 thin fill=blue
text 146.4 69.3 "network (14 bits)" center size=6.2
poly 213.6 64 367.2 64 367.2 79 213.6 79 thin fill=green
text 290.4 69.3 "host (16 bits)" center size=6.2
text 380 68.9 "128 to 191" left size=6.8
text 44 49.9 "C" center bold size=7.6
poly 60 45 88.8 45 88.8 60 60 60 thin fill=pink
text 74.4 50.3 "110" center size=6.2
poly 88.8 45 290.4 45 290.4 60 88.8 60 thin fill=blue
text 189.6 50.3 "network (21 bits)" center size=6.2
poly 290.4 45 367.2 45 367.2 60 290.4 60 thin fill=green
text 328.8 50.3 "host (8 bits)" center size=6.2
text 380 49.9 "192 to 223" left size=6.8
text 44 30.9 "D" center bold size=7.6
poly 60 26 98.4 26 98.4 41 60 41 thin fill=pink
text 79.2 31.3 "1110" center size=6.2
poly 98.4 26 367.2 26 367.2 41 98.4 41 thin fill=cream
text 232.8 31.3 "multicast address (28 bits)" center size=6.2
text 380 30.9 "224 to 239" left size=6.8
text 44 11.9 "E" center bold size=7.6
poly 60 7 98.4 7 98.4 22 60 22 thin fill=pink
text 79.2 12.3 "1111" center size=6.2
poly 98.4 7 367.2 7 367.2 22 98.4 22 thin fill=cream
text 232.8 12.3 "reserved for future use" center size=6.2
text 380 11.9 "240 to 255" left size=6.8
text 44 103.9 "class" center italic size=6.8
text 380 103.9 "first byte" left italic size=6.8
:::

| Class | First byte | Prefix | Number of networks | Addresses in each network | Use |
|---|---|---|---|---|---|
| **A** | 0 to 127 | 8 | 128 (126 usable) | 16 777 216 | Large organizations |
| **B** | 128 to 191 | 16 | 16 384 | 65 536 | Medium organizations |
| **C** | 192 to 223 | 24 | 2 097 152 | 256 | Small organizations |
| **D** | 224 to 239 | - | - | - | Multicast |
| **E** | 240 to 255 | - | - | - | Reserved for future use |

- **Address depletion:** the addresses were not distributed properly. A class A network has more addresses than any organization needs, and a class C network is too small for most of them. So most addresses were **wasted**, and no more were available.
- **Subnetting:** a class A or B block is divided into several **subnets**. Each subnet has a longer prefix. It did not succeed, because large organizations were not happy to share their blocks.
- **Supernetting:** several class C blocks are combined into a larger block. It did not work either, because it makes the routing of packets more difficult.
- **Advantage:** from an address we find the **class** at once, and so the prefix length. No extra information is needed.

## 3.3.2 Classless addressing

**Classless addressing** was announced by the Internet authorities in 1996. **Variable-length blocks** are used that belong to no class: 1 address, 2, 4, 128 addresses and so on. The number of addresses in a block must be a **power of 2**. The prefix length can be from 0 to 32. A small prefix means a larger network.

**Slash notation (CIDR, classless interdomain routing):** the prefix length is added to the address after a slash: **byte.byte.byte.byte/n**. Example: 12.24.76.8/8.

**Information from an address.** If any address of the block and n are known:

:::panel
Number of addresses **N = 2^{32−n}**
**First address** (network address): keep the n leftmost bits and set the other bits to **0**.
**Last address:** keep the n leftmost bits and set the other bits to **1**.
:::

**Address mask:** a 32-bit number in which the n leftmost bits are 1 and the rest 0. A program can use it: N = NOT(mask) + 1; first address = (any address) AND (mask); last address = (any address) OR (NOT mask).

:::note Example 1 (information of a block)
One address of a block is 185.60.77.140/27. Find the number of addresses, the first and the last address, and the mask.
N = 2^{32−27} = 2^{5} = **32 addresses**. Last byte 140 = 100|01100 (3 bits belong to the prefix).
First address: 100|00000 = 128, so **185.60.77.128/27**. Last address: 100|11111 = 159, so **185.60.77.159/27**.
Mask: 27 ones = **255.255.255.224**. Check: 159 − 128 + 1 = 32.
:::

- **Network address:** the first address. It is used in routing a packet to its destination network.
- **Block allocation** is done by **ICANN**, which gives large blocks to ISPs. Two restrictions: the number of addresses must be a **power of 2**, and the **first address must be divisible** by the number of addresses in the block.
- **Subnetting:** an organization can divide its block into subblocks. All subnets need a number of addresses that is a power of 2, and the prefix length is n_{sub} = 32 − log_{2}N_{sub}. Start with the **largest** subnet, so that the divisibility rule is fulfilled.

:::note Example 2 (subnetting)
A college has the block 192.168.40.0/24. Four departments need 100, 50, 25 and 10 addresses. Divide the block.
| Department | Needs | Prefix | Subnet | Range of the last byte | Usable |
|---|---|---|---|---|---|
| 1 | 100 | /25 | 192.168.40.0/25 | 0 to 127 | 126 |
| 2 | 50 | /26 | 192.168.40.128/26 | 128 to 191 | 62 |
| 3 | 25 | /27 | 192.168.40.192/27 | 192 to 223 | 30 |
| 4 | 10 | /28 | 192.168.40.224/28 | 224 to 239 | 14 |
The first address of each subnet is the network, and the last one is its broadcast address. The block 192.168.40.240/28 is still free.
:::

- **Address aggregation (summarization, route summarization):** blocks are combined into a larger block. An ISP with many small blocks can advertise one large block to the rest of the Internet, and the routing tables become smaller.

:::note Example 3 (aggregation)
Combine the blocks 200.10.8.0/24, 200.10.9.0/24, 200.10.10.0/24 and 200.10.11.0/24.
The third bytes are 000010**00**, 000010**01**, 000010**10** and 000010**11**. The first 22 bits are equal, so the result is **200.10.8.0/22**.
:::

| Special address | Meaning |
|---|---|
| **0.0.0.0/32** | This-host: a host needs to send but does not know its own address |
| **255.255.255.255/32** | Limited broadcast: to all devices in the network |
| **127.0.0.0/8** | Loopback: the packet never leaves the host; for testing software |
| **10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 169.254.0.0/16** | Private addresses |
| **224.0.0.0/4** | Multicast addresses |

## 3.3.3 DHCP and NAT

**Dynamic Host Configuration Protocol (DHCP)** is an application-layer program (client-server) that automatically assigns addresses. It is called a **plug-and-play** protocol. It gives four pieces of information: the IP address, the prefix (mask), the address of the default router and the address of a name server.

:::fig DHCP gives a host its IP address
type: draw
size: 460 123
poly 85 97 155 97 155 117 85 117 thin fill=blue
text 120 104.4 "new host" center bold size=7.2
line 120 97 120 7 thin
poly 305 97 375 97 375 117 305 117 thin fill=green
text 340 104.4 "DHCP server" center bold size=7.2
line 340 97 340 7 thin
arrow 120 89 340 83 navy
text 230 89.4 "DISCOVER (broadcast)" center size=6.8
arrow 340 69 120 63 red
text 230 69.4 "OFFER: an IP address" center size=6.8
arrow 120 49 340 43 navy
text 230 49.4 "REQUEST" center size=6.8
arrow 340 29 120 23 red
text 230 29.4 "ACK: address, mask, gateway, lease time" center size=6.8
:::

DHCP uses the UDP ports **67** (server) and **68** (client). Messages: DHCPDISCOVER, DHCPOFFER, DHCPREQUEST, DHCPACK. The address is **leased** for a time.

**Network Address Translation (NAT)** maps between private and universal addresses. A site uses a set of private addresses inside and at least one global address for the communication with the rest of the world. The router changes the source address of each outgoing packet and the destination address of each incoming packet. With a **five-column table** (private address and port, external address and port, protocol) several private hosts can talk to the same server.

:::fig Network address translation
type: draw
size: 460 125.6
poly 6 15.6 230 15.6 230 119.6 6 119.6 thin fill=grey
poly 10 86.6 86 86.6 86 108.6 10 108.6 thin fill=blue
text 48 99.5 "PC 1" center bold size=6.8
text 48 90.9 "192.168.1.10" center bold size=6.8
poly 10 26.6 86 26.6 86 48.6 10 48.6 thin fill=blue
text 48 39.5 "PC 2" center bold size=6.8
text 48 30.9 "192.168.1.11" center bold size=6.8
poly 153 53.6 227 53.6 227 81.6 153 81.6 thin fill=cream
text 190 69.5 "NAT box" center bold size=6.8
text 190 60.9 "203.0.113.7" center bold size=6.8
poly 364 55.6 444 55.6 444 79.6 364 79.6 thin fill=green
text 404 65.2 "web server" center bold size=6.8
arrow 86.5 95.6 152 75.6 navy
arrow 86.5 39.6 152 59.6 navy
arrow 227.5 72.6 363.5 72.6 navy
arrow 363.5 61.6 227.5 61.6 red
text 296 81 "source 203.0.113.7, port 40001" center size=6.2
text 296 49 "to 203.0.113.7, port 40001" center size=6.2
text 118 7 "private network" center italic size=6.6
text 320 23 "table: 40001 = 192.168.1.10, port 51500" center bold size=6.6
:::

# 3.4 The IPv4 Datagram

IPv4 is an unreliable, **connectionless** datagram protocol with **best-effort** delivery: packets can be corrupted, lost, arrive out of order or be delayed. If reliability is important, IPv4 must be paired with TCP.

A datagram has a **header** of 20 to 60 bytes and a **payload**. The total length is 20 to 65 535 bytes.

:::fig The IPv4 header (32 bits per row)
type: draw
size: 460 122.9
text 55.7 110.9 "0" center size=6
text 146.9 110.9 "8" center size=6
text 238.1 110.9 "16" center size=6
text 329.3 110.9 "24" center size=6
text 409.1 110.9 "31" center size=6
poly 50 92 95.6 92 95.6 109 50 109 thin fill=pink
text 72.8 98.2 "Version" center size=6.4
poly 95.6 92 141.2 92 141.2 109 95.6 109 thin fill=pink
text 118.4 98.2 "IHL" center size=6.4
poly 141.2 92 232.4 92 232.4 109 141.2 109 thin fill=cream
text 186.8 98.2 "Differentiated services" center size=6.4
poly 232.4 92 414.8 92 414.8 109 232.4 109 thin fill=blue
text 323.6 98.2 "Total length" center size=6.4
poly 50 75 232.4 75 232.4 92 50 92 thin fill=green
text 141.2 81.2 "Identification" center size=6.4
poly 232.4 75 266.6 75 266.6 92 232.4 92 thin fill=green
text 249.5 81.2 "0 DF MF" center size=6.4
poly 266.6 75 414.8 75 414.8 92 266.6 92 thin fill=green
text 340.7 81.2 "Fragment offset" center size=6.4
poly 50 58 141.2 58 141.2 75 50 75 thin fill=cream
text 95.6 64.2 "Time to live" center size=6.4
poly 141.2 58 232.4 58 232.4 75 141.2 75 thin fill=cream
text 186.8 64.2 "Protocol" center size=6.4
poly 232.4 58 414.8 58 414.8 75 232.4 75 thin fill=blue
text 323.6 64.2 "Header checksum" center size=6.4
poly 50 41 414.8 41 414.8 58 50 58 thin fill=lav
text 232.4 47.2 "Source address" center size=6.4
poly 50 24 414.8 24 414.8 41 50 41 thin fill=lav
text 232.4 30.2 "Destination address" center size=6.4
poly 50 7 414.8 7 414.8 24 50 24 thin fill=white
text 232.4 13.2 "Options (0 or more words)" center size=6.4
:::

| Field | Meaning |
|---|---|
| **Version** | 4 |
| **IHL** | Header length in 32-bit words: 5 to 15 (20 to 60 bytes) |
| **Differentiated services** | 6 bits: class of service; 2 bits: ECN |
| **Total length** | Header and data, at most 65 535 bytes |
| **Identification** | All fragments of a packet have the same value |
| **DF, MF** | Don't fragment; more fragments (1 in all but the last one) |
| **Fragment offset** | Position of the fragment, in units of 8 bytes |
| **Time to live** | Reduced at each hop; at zero the packet is discarded |
| **Protocol** | The transport process: 6 = TCP, 17 = UDP, 1 = ICMP |
| **Header checksum** | Checks the header only; computed again at each hop |
| **Source, destination address** | IP addresses of the network interfaces |
| **Options** | Security, strict and loose source routing, record route, timestamp |

:::note Example 4 (header fields)
An IPv4 packet has the first 8 bits 01000101, the total length 0x0028 and the TTL 0x01. How many bytes of options and data does it carry, and how far can it travel?
01000101: version 4, header length 5 × 4 = 20 bytes, so there are **no options**. Total length 40 bytes: 40 − 20 = **20 bytes of data**. TTL = 1: it can travel only **one hop**.
:::

## 3.4.1 Fragmentation

Each link-layer protocol has a **maximum transfer unit (MTU)**, the maximum size of the payload of a frame: 1500 bytes for an Ethernet LAN. If the datagram is larger than the MTU, it must be divided: **fragmentation**. Each fragment has its own header and can be fragmented again. The **reassembly** is done only by the **destination host**, because each fragment is an independent datagram.

Three fields are related to fragmentation: **identification** (all fragments have the same number), **flags** (D: do not fragment; M: more fragments) and **fragmentation offset** (position in the original datagram, in units of 8 bytes).

:::fig IPv4 fragmentation: the offset counts units of 8 bytes
type: draw
size: 460 95.6
text 16 79 "original" left bold size=7
poly 70 73.6 104 73.6 104 89.6 70 89.6 thin fill=pink
text 87 79.2 "header" center bold size=6.8
poly 104 73.6 404 73.6 404 89.6 104 89.6 thin fill=blue
text 254 79.2 "5000 bytes of data" center bold size=6.8
text 414 79 "5020 bytes" left size=6.6
poly 22 27.6 38 27.6 38 43.6 22 43.6 thin fill=pink
text 30 33.2 "H" center bold size=6.8
poly 38 27.6 118 27.6 118 43.6 38 43.6 thin fill=blue
text 78 33.2 "1400" center bold size=6.8
text 70 17 "offset 0" center size=6.6
text 70 7 "MF = 1" center size=6.6
poly 130 27.6 146 27.6 146 43.6 130 43.6 thin fill=pink
text 138 33.2 "H" center bold size=6.8
poly 146 27.6 226 27.6 226 43.6 146 43.6 thin fill=blue
text 186 33.2 "1400" center bold size=6.8
text 178 17 "offset 175" center size=6.6
text 178 7 "MF = 1" center size=6.6
poly 238 27.6 254 27.6 254 43.6 238 43.6 thin fill=pink
text 246 33.2 "H" center bold size=6.8
poly 254 27.6 334 27.6 334 43.6 254 43.6 thin fill=blue
text 294 33.2 "1400" center bold size=6.8
text 286 17 "offset 350" center size=6.6
text 286 7 "MF = 1" center size=6.6
poly 346 27.6 362 27.6 362 43.6 346 43.6 thin fill=pink
text 354 33.2 "H" center bold size=6.8
poly 362 27.6 408 27.6 408 43.6 362 43.6 thin fill=blue
text 385 33.2 "800" center bold size=6.8
text 377 17 "offset 525" center size=6.6
text 377 7 "MF = 0" center size=6.6
arrow 230 71.6 230 47.6 navy
text 238 57 "MTU 1420 bytes: 20 + 1400" left size=6.6
:::

:::note Example 5 (fragmentation)
An IP packet of 5020 bytes (20-byte header) must cross a network with an MTU of 1420 bytes. Find the fragments.
Each fragment carries 1420 − 20 = 1400 bytes; 1400 is divisible by 8. 5000 = 3 × 1400 + 800, so there are **4 fragments** with 1400, 1400, 1400 and 800 bytes. Offsets in units of 8 bytes: **0, 175, 350, 525**. MF = 1, 1, 1, 0.
:::

**Options:** they can be up to 40 bytes and are for testing and debugging. Single-byte: *no-operation, end-of-option*. Multiple-byte: *record route, strict source route, loose source route, timestamp*.

# 3.5 The IPv6 Datagram

**Why IPv6?** The addresses of IPv4 are running out. Changes in the new version:

1. **Larger address space:** 128 bits instead of 32 bits.
2. **Better header format:** options are separated from the base header. This speeds up the routing.
3. **New options** and allowance for **extension**.
4. **Support for resource allocation:** a traffic class and a flow label instead of the type-of-service field.
5. **Support for more security:** encryption and authentication.

The packet has a **base header of 40 bytes** and a payload of up to 65 535 bytes. The payload consists of optional **extension headers** and the data from the upper layer.

:::fig The IPv6 fixed header (40 bytes)
type: draw
size: 460 88.9
text 55.7 76.9 "0" center size=6
text 146.9 76.9 "8" center size=6
text 238.1 76.9 "16" center size=6
text 329.3 76.9 "24" center size=6
text 409.1 76.9 "31" center size=6
poly 50 58 95.6 58 95.6 75 50 75 thin fill=pink
text 72.8 64.2 "Version" center size=6.4
poly 95.6 58 186.8 58 186.8 75 95.6 75 thin fill=cream
text 141.2 64.2 "Diff. services" center size=6.4
poly 186.8 58 414.8 58 414.8 75 186.8 75 thin fill=green
text 300.8 64.2 "Flow label" center size=6.4
poly 50 41 232.4 41 232.4 58 50 58 thin fill=blue
text 141.2 47.2 "Payload length" center size=6.4
poly 232.4 41 323.6 41 323.6 58 232.4 58 thin fill=cream
text 278 47.2 "Next header" center size=6.4
poly 323.6 41 414.8 41 414.8 58 323.6 58 thin fill=cream
text 369.2 47.2 "Hop limit" center size=6.4
poly 50 24 414.8 24 414.8 41 50 41 thin fill=lav
text 232.4 30.2 "Source address (16 bytes = 4 rows)" center size=6.4
poly 50 7 414.8 7 414.8 24 50 24 thin fill=lav
text 232.4 13.2 "Destination address (16 bytes = 4 rows)" center size=6.4
:::

| Field | Bits | Meaning |
|---|---|---|
| **Version** | 4 | 6 |
| **Traffic class** | 8 | Distinguishes payloads with different delivery requirements |
| **Flow label** | 20 | Special handling for a particular flow of data |
| **Payload length** | 16 | Length of the datagram without the base header |
| **Next header** | 8 | Type of the first extension header, or of the data after the base header |
| **Hop limit** | 8 | Same purpose as the TTL in IPv4 |
| **Source, destination address** | 128 each | IPv6 addresses |

**Flow label.** To a router, a **flow** is a sequence of packets that share the same characteristics: the same path, the same resources, the same kind of security. The router has a **flow label table**. It can speed up the processing (a table lookup instead of a routing algorithm) and can support real-time audio and video.

**Extension headers.** Six types are defined:

| Extension header | Use |
|---|---|
| **Hop-by-hop option** | Information for all routers on the path (Pad1, PadN, jumbo payload) |
| **Source routing** | Combines strict and loose source route of IPv4 |
| **Fragmentation** | Only the **original source** can fragment; it uses path MTU discovery |
| **Authentication** | Validates the sender and ensures the integrity of the data |
| **Encrypted security payload (ESP)** | Confidentiality |
| **Destination option** | Information only for the destination; routers may not access it |

:::fig Chain of IPv6 extension headers: each header names the next one
type: draw
size: 460 57.4
poly 60 7 122 7 122 29 60 29 thin fill=cream
text 91 15.5 "Base header" center size=7
poly 122 7 184 7 184 29 122 29 thin fill=pink
text 153 15.5 "Hop-by-hop" center size=7
poly 184 7 236 7 236 29 184 29 thin fill=green
text 210 15.5 "Routing" center size=7
poly 236 7 306 7 306 29 236 29 thin fill=lav
text 271 15.5 "Authentication" center size=7
poly 306 7 402 7 402 29 306 29 thin fill=blue
text 354 15.5 "TCP segment" center size=7
pline 91.0 30 91.0 42 153.0 42 navy
arrow 153 42 153 30 navy
text 122 45.4 "next: hop-by-hop" center size=5.8
pline 153.0 30 153.0 42 210.0 42 navy
arrow 210 42 210 30 navy
text 181.5 45.4 "next: routing" center size=5.8
pline 210.0 30 210.0 42 271.0 42 navy
arrow 271 42 271 30 navy
text 240.5 45.4 "next: authentic." center size=5.8
pline 271.0 30 271.0 42 354.0 42 navy
arrow 354 42 354 30 navy
text 312.5 45.4 "next: TCP" center size=5.8
:::

**Writing addresses:** eight groups of four hexadecimal digits, separated by colons. Leading zeros in a group can be omitted, and **one** run of zero groups can be replaced by two colons.

:::note Example 6 (short form of an IPv6 address)
Shorten 2001:0DB8:0000:0000:0000:0000:45AB:0012.
Without leading zeros: 2001:DB8:0:0:0:0:45AB:12. With two colons for the zero groups: **2001:DB8::45AB:12**.
:::

| Point | IPv4 | IPv6 |
|---|---|---|
| Address | 32 bits | 128 bits |
| Header | 20 to 60 bytes | Fixed, 40 bytes |
| Header checksum | Yes | No |
| Fragmentation | By routers and hosts | Only by the source host |
| Options | In the header | Extension headers |
| Broadcast | Yes | No, multicast is used |

# 3.6 Introduction to Routing Algorithms

In **unicast routing** a packet is routed hop by hop from its source to its destination with the help of forwarding tables. Only the routers need the tables.

- **An internet as a graph:** each router is a **node** and each network between two routers is an **edge**. Each edge has a **cost**. If there is no edge, the cost is infinity.
- **Least-cost routing:** the best route is the one with the **least total cost**.
- **Least-cost tree:** a tree with the source router as the root that spans the whole graph, in which the path from the root to every other node is the shortest. With N routers there are N least-cost trees, one for each node.
- **Two properties:** (1) the least-cost route from X to Y in the tree of X is the **inverse** of the route from Y to X in the tree of Y, and the cost is the same; (2) instead of travelling from X to Z on the tree of X, we can travel from X to Y on the tree of X and continue from Y to Z on the tree of Y.

:::fig A weighted graph and the least-cost tree of the node A
type: draw
size: 460 129
line 32.2 76.1 66.6 105.1 navy
text 43.4 96 "2" center size=7
line 32.2 63.1 66.6 34.1 navy
text 43.4 38 "5" center size=7
line 74.2 101.6 74.2 37.6 navy
text 82.2 67 "2" center size=7
line 84.2 111.6 138.6 111.6 navy
text 111.4 117 "7" center size=7
line 84.2 27.6 138.6 27.6 navy
text 111.4 16 "3" center size=7
line 148.6 101.6 148.6 37.6 navy
text 156.6 67 "1" center size=7
line 156.2 105.1 190.6 76.1 navy
text 179.4 96 "4" center size=7
line 156.2 34.1 190.6 63.1 navy
text 179.4 38 "7" center size=7
circle 24.6 69.6 10 thin fill=cream
text 24.6 67 "A" center bold size=7.4
circle 74.2 111.6 10 thin fill=cream
text 74.2 109 "B" center bold size=7.4
circle 74.2 27.6 10 thin fill=cream
text 74.2 25 "C" center bold size=7.4
circle 148.6 111.6 10 thin fill=cream
text 148.6 109 "D" center bold size=7.4
circle 148.6 27.6 10 thin fill=cream
text 148.6 25 "E" center bold size=7.4
circle 198.2 69.6 10 thin fill=cream
text 198.2 67 "F" center bold size=7.4
line 276.2 76.1 310.6 105.1 red
text 287.4 96 "2" center bold size=7
line 276.2 63.1 310.6 34.1 cons
text 287.4 38 "5" center size=7
line 318.2 101.6 318.2 37.6 red
text 326.2 67 "2" center bold size=7
line 328.2 111.6 382.6 111.6 cons
text 355.4 117 "7" center size=7
line 328.2 27.6 382.6 27.6 red
text 355.4 16 "3" center bold size=7
line 392.6 101.6 392.6 37.6 red
text 400.6 67 "1" center bold size=7
line 400.2 105.1 434.6 76.1 red
text 423.4 96 "4" center bold size=7
line 400.2 34.1 434.6 63.1 cons
text 423.4 38 "7" center size=7
circle 268.6 69.6 10 thin fill=pink
text 268.6 67 "A" center bold size=7.4
circle 318.2 111.6 10 thin fill=cream
text 318.2 109 "B" center bold size=7.4
circle 318.2 27.6 10 thin fill=cream
text 318.2 25 "C" center bold size=7.4
circle 392.6 111.6 10 thin fill=cream
text 392.6 109 "D" center bold size=7.4
circle 392.6 27.6 10 thin fill=cream
text 392.6 25 "E" center bold size=7.4
circle 442.2 69.6 10 thin fill=cream
text 442.2 67 "F" center bold size=7.4
text 0 7 "" left size=7.2
:::

# 3.7 Distance-Vector Routing

In **distance-vector (DV) routing** each node first creates its own least-cost tree with the little information that it has about its **immediate neighbours**. The incomplete trees are exchanged between neighbours, so they become more and more complete. A router continuously tells **all its neighbours what it knows about the whole internet**.

**Bellman-Ford equation:** the least cost between x and y through the intermediary nodes a, b, c, ...:

:::panel
**D_{xy} = min{ (c_{xa} + D_{ay}), (c_{xb} + D_{by}), (c_{xc} + D_{cy}), ... }**
If a path already exists: **D_{xy} = min{ D_{xy}, (c_{xz} + D_{zy}) }**
:::

**Distance vector:** a one-dimensional array that gives the least costs from the root to all destinations. It does not give the path. At the start a node knows only the distances to its neighbours; all others are infinity.

**Algorithm for the node x:**

```
initialize:  for every node y:  D[y] = c[x][y] if y is a neighbour, else infinity;  D[x] = 0
             send the vector D to all the neighbours
repeat forever:
    wait for a vector Dw from a neighbour w, or for a change of a link
    for every node y:   D[y] = min( D[y], c[x][w] + Dw[y] )       // Bellman-Ford
    if D has changed:   send D to all the neighbours
```

:::note Example 7 (distance vector by hand)
In the example network, C has the neighbours A (cost 5), B (cost 2) and E (cost 3). It receives the three vectors below. Compute the new table of C.
| To | From A | From B | From E | Through A, B, E | New distance | Line |
|---|---|---|---|---|---|---|
| A | 0 | 2 | 7 | 5, 4, 10 | **4** | B |
| B | 2 | 0 | 5 | 7, 2, 8 | **2** | B |
| C | 4 | 2 | 3 | - | **0** | - |
| D | 8 | 6 | 1 | 13, 8, 4 | **4** | E |
| E | 7 | 5 | 0 | 12, 7, 3 | **3** | E |
| F | 12 | 10 | 5 | 17, 12, 8 | **8** | E |
:::

## 3.7.1 Count to infinity

A problem of DV routing: a **decrease** in cost (good news) travels quickly, but an **increase** in cost (bad news) travels slowly. If a link is broken (cost infinity), all the other routers should know it immediately, but it takes some time. This is **count to infinity**.

:::fig Count to infinity: distances to A stored in the routers B, C and D
type: draw
size: 460 163
text 130 151 "(a) A comes up: good news" center bold size=7.2
circle 82 133.6 9 thin fill=pink
text 82 131 "A" center bold size=7
line 91 133.6 107 133.6 navy
circle 116 133.6 9 thin fill=cream
text 116 131 "B" center bold size=7
line 125 133.6 141 133.6 navy
circle 150 133.6 9 thin fill=cream
text 150 131 "C" center bold size=7
line 159 133.6 175 133.6 navy
circle 184 133.6 9 thin fill=cream
text 184 131 "D" center bold size=7
text 82 109 "initially" right size=6.6
poly 99 104.1 133 104.1 133 119.1 99 119.1 thin fill=white
text 116 109.1 "-" center bold size=7
poly 133 104.1 167 104.1 167 119.1 133 119.1 thin fill=white
text 150 109.1 "-" center bold size=7
poly 167 104.1 201 104.1 201 119.1 167 119.1 thin fill=white
text 184 109.1 "-" center bold size=7
text 82 92 "1 exchange" right size=6.6
poly 99 87.1 133 87.1 133 102.1 99 102.1 thin fill=green
text 116 92.1 "1" center bold size=7
poly 133 87.1 167 87.1 167 102.1 133 102.1 thin fill=white
text 150 92.1 "-" center bold size=7
poly 167 87.1 201 87.1 201 102.1 167 102.1 thin fill=white
text 184 92.1 "-" center bold size=7
text 82 75 "2 exchanges" right size=6.6
poly 99 70.1 133 70.1 133 85.1 99 85.1 thin fill=green
text 116 75.1 "1" center bold size=7
poly 133 70.1 167 70.1 167 85.1 133 85.1 thin fill=green
text 150 75.1 "2" center bold size=7
poly 167 70.1 201 70.1 201 85.1 167 85.1 thin fill=white
text 184 75.1 "-" center bold size=7
text 82 58 "3 exchanges" right size=6.6
poly 99 53.1 133 53.1 133 68.1 99 68.1 thin fill=green
text 116 58.1 "1" center bold size=7
poly 133 53.1 167 53.1 167 68.1 133 68.1 thin fill=green
text 150 58.1 "2" center bold size=7
poly 167 53.1 201 53.1 201 68.1 167 68.1 thin fill=green
text 184 58.1 "3" center bold size=7
text 358 151 "(b) A goes down: bad news" center bold size=7.2
circle 310 133.6 9 thin fill=pink
text 310 131 "A" center bold size=7
line 319 133.6 335 133.6 navy
circle 344 133.6 9 thin fill=cream
text 344 131 "B" center bold size=7
line 353 133.6 369 133.6 navy
circle 378 133.6 9 thin fill=cream
text 378 131 "C" center bold size=7
line 387 133.6 403 133.6 navy
circle 412 133.6 9 thin fill=cream
text 412 131 "D" center bold size=7
text 310 109 "initially" right size=6.6
poly 327 104.1 361 104.1 361 119.1 327 119.1 thin fill=pink
text 344 109.1 "1" center bold size=7
poly 361 104.1 395 104.1 395 119.1 361 119.1 thin fill=pink
text 378 109.1 "2" center bold size=7
poly 395 104.1 429 104.1 429 119.1 395 119.1 thin fill=pink
text 412 109.1 "3" center bold size=7
text 310 92 "1 exchange" right size=6.6
poly 327 87.1 361 87.1 361 102.1 327 102.1 thin fill=pink
text 344 92.1 "3" center bold size=7
poly 361 87.1 395 87.1 395 102.1 361 102.1 thin fill=pink
text 378 92.1 "2" center bold size=7
poly 395 87.1 429 87.1 429 102.1 395 102.1 thin fill=pink
text 412 92.1 "3" center bold size=7
text 310 75 "2 exchanges" right size=6.6
poly 327 70.1 361 70.1 361 85.1 327 85.1 thin fill=pink
text 344 75.1 "3" center bold size=7
poly 361 70.1 395 70.1 395 85.1 361 85.1 thin fill=pink
text 378 75.1 "4" center bold size=7
poly 395 70.1 429 70.1 429 85.1 395 85.1 thin fill=pink
text 412 75.1 "3" center bold size=7
text 310 58 "3 exchanges" right size=6.6
poly 327 53.1 361 53.1 361 68.1 327 68.1 thin fill=pink
text 344 58.1 "5" center bold size=7
poly 361 53.1 395 53.1 395 68.1 361 68.1 thin fill=pink
text 378 58.1 "4" center bold size=7
poly 395 53.1 429 53.1 429 68.1 395 68.1 thin fill=pink
text 412 58.1 "5" center bold size=7
text 310 41 "4 exchanges" right size=6.6
poly 327 36.1 361 36.1 361 51.1 327 51.1 thin fill=pink
text 344 41.1 "5" center bold size=7
poly 361 36.1 395 36.1 395 51.1 361 51.1 thin fill=pink
text 378 41.1 "6" center bold size=7
poly 395 36.1 429 36.1 429 51.1 395 51.1 thin fill=pink
text 412 41.1 "5" center bold size=7
text 310 24 "5 exchanges" right size=6.6
poly 327 19.1 361 19.1 361 34.1 327 34.1 thin fill=pink
text 344 24.1 "7" center bold size=7
poly 361 19.1 395 19.1 395 34.1 361 34.1 thin fill=pink
text 378 24.1 "6" center bold size=7
poly 395 19.1 429 19.1 429 34.1 395 34.1 thin fill=pink
text 412 24.1 "7" center bold size=7
text 310 7 "..." right size=6.6
text 378 7 "and so on to infinity" center italic size=6.8
:::

**Two-node loop.** A and B both have a route to X; B reaches X through A. The link between A and X breaks, and A sets its cost to 16 (infinity). If B sends its vector to A **before** it receives the update, A believes that B has found another way to X. The packets then bounce between A and B, and the cost increases step by step.

- **Split horizon:** a node sends only **part** of its table through each interface. If B thinks that the best route to X is through A, it does not tell A about X.
- **Poisoned reverse:** B still advertises X to A, but with the distance **infinity**: "Do not use this value; what I know comes from you."
- **Three-node instability:** if the loop has three nodes, the stability cannot be guaranteed by split horizon and poisoned reverse.

# 3.8 Link-State Routing

In **link-state (LS) routing** the cost of an edge is called the **state of the link**. Each node needs a **complete map** of the network: the **link-state database (LSDB)**. There is only one LSDB for the whole internet; each node has a duplicate of it.

**How the LSDB is created:** each node sends greeting messages to its neighbours and collects two pieces of information: the identity of the node and the cost of the link. This is the **LS packet (LSP)**. Each node sends its LSP to **all** nodes by **flooding**: it compares a new LSP with the copy that it has; if it is newer (larger sequence number), it keeps it and sends a copy out of each interface except the one from which it arrived. So a router tells **all nodes what it knows about its neighbours**.

:::fig The link state packets of the example network
type: draw
size: 460 106.4
poly 19 77 73 77 73 91 19 91 thin fill=cream
text 46 81.5 "A" center size=7
poly 19 63 73 63 73 77 19 77 thin fill=white
text 46 67.5 "Seq." center size=7
poly 19 49 73 49 73 63 19 63 thin fill=white
text 46 53.5 "Age" center size=7
poly 19 35 73 35 73 49 19 49 thin fill=blue
text 46 39.5 "B  2" center size=7
poly 19 21 73 21 73 35 19 35 thin fill=blue
text 46 25.5 "C  5" center size=7
text 46 94.4 "" center size=7.2
poly 93 77 147 77 147 91 93 91 thin fill=cream
text 120 81.5 "B" center size=7
poly 93 63 147 63 147 77 93 77 thin fill=white
text 120 67.5 "Seq." center size=7
poly 93 49 147 49 147 63 93 63 thin fill=white
text 120 53.5 "Age" center size=7
poly 93 35 147 35 147 49 93 49 thin fill=blue
text 120 39.5 "A  2" center size=7
poly 93 21 147 21 147 35 93 35 thin fill=blue
text 120 25.5 "C  2" center size=7
poly 93 7 147 7 147 21 93 21 thin fill=blue
text 120 11.5 "D  7" center size=7
text 120 94.4 "" center size=7.2
poly 167 77 221 77 221 91 167 91 thin fill=cream
text 194 81.5 "C" center size=7
poly 167 63 221 63 221 77 167 77 thin fill=white
text 194 67.5 "Seq." center size=7
poly 167 49 221 49 221 63 167 63 thin fill=white
text 194 53.5 "Age" center size=7
poly 167 35 221 35 221 49 167 49 thin fill=blue
text 194 39.5 "A  5" center size=7
poly 167 21 221 21 221 35 167 35 thin fill=blue
text 194 25.5 "B  2" center size=7
poly 167 7 221 7 221 21 167 21 thin fill=blue
text 194 11.5 "E  3" center size=7
text 194 94.4 "" center size=7.2
poly 241 77 295 77 295 91 241 91 thin fill=cream
text 268 81.5 "D" center size=7
poly 241 63 295 63 295 77 241 77 thin fill=white
text 268 67.5 "Seq." center size=7
poly 241 49 295 49 295 63 241 63 thin fill=white
text 268 53.5 "Age" center size=7
poly 241 35 295 35 295 49 241 49 thin fill=blue
text 268 39.5 "B  7" center size=7
poly 241 21 295 21 295 35 241 35 thin fill=blue
text 268 25.5 "E  1" center size=7
poly 241 7 295 7 295 21 241 21 thin fill=blue
text 268 11.5 "F  4" center size=7
text 268 94.4 "" center size=7.2
poly 315 77 369 77 369 91 315 91 thin fill=cream
text 342 81.5 "E" center size=7
poly 315 63 369 63 369 77 315 77 thin fill=white
text 342 67.5 "Seq." center size=7
poly 315 49 369 49 369 63 315 63 thin fill=white
text 342 53.5 "Age" center size=7
poly 315 35 369 35 369 49 315 49 thin fill=blue
text 342 39.5 "C  3" center size=7
poly 315 21 369 21 369 35 315 35 thin fill=blue
text 342 25.5 "D  1" center size=7
poly 315 7 369 7 369 21 315 21 thin fill=blue
text 342 11.5 "F  7" center size=7
text 342 94.4 "" center size=7.2
poly 389 77 443 77 443 91 389 91 thin fill=cream
text 416 81.5 "F" center size=7
poly 389 63 443 63 443 77 389 77 thin fill=white
text 416 67.5 "Seq." center size=7
poly 389 49 443 49 443 63 389 63 thin fill=white
text 416 53.5 "Age" center size=7
poly 389 35 443 35 443 49 389 49 thin fill=blue
text 416 39.5 "D  4" center size=7
poly 389 21 443 21 443 35 389 35 thin fill=blue
text 416 25.5 "E  7" center size=7
text 416 94.4 "" center size=7.2
:::

**Least-cost tree with Dijkstra's algorithm:**

1. The node chooses itself as the root of the tree and sets the total cost of each node from its LSDB.
2. It selects one node among all the nodes that are not in the tree, the one **closest to the root**, and adds it. Then the costs of all other nodes not in the tree are updated, because the paths may have changed.
3. Step 2 is repeated until all nodes are in the tree.

:::panel
D[y] = min{ D[y], D[w] + c[w][y] }, where w is the node that was just added
:::

:::note Example 8 (Dijkstra by hand)
Find the shortest paths from A in the network of the figure.
| Permanent node | B | C | D | E | F |
|---|---|---|---|---|---|
| A | (2, A) | (5, A) | infinity | infinity | infinity |
| B | **(2, A)** | (4, B) | (9, B) | infinity | infinity |
| C |  | **(4, B)** | (9, B) | (7, C) | infinity |
| E |  |  | (8, E) | **(7, C)** | (14, E) |
| D |  |  | **(8, E)** |  | (12, D) |
| F |  |  |  |  | **(12, D)** |
The shortest path to F is A - B - C - E - D - F with the cost **12**.
:::

| Point | Distance vector | Link state |
|---|---|---|
| Information sent | The whole table (distances to all) | The state of its own lines only |
| Sent to | Neighbours only | All routers, by flooding |
| Knowledge | No picture of the topology | The complete topology |
| Algorithm | Bellman-Ford | Dijkstra |
| Convergence | Slow, count to infinity | Fast |
| Memory and computation | Little | More |
| Example | RIP | OSPF, IS-IS |

# 3.9 Path-Vector Routing

Both LS and DV routing are based on the **least-cost goal**. But sometimes this is not the priority: a sender may want to prevent its packets from going through certain routers (for example, a competitor). **Path-vector (PV) routing** is designed for this; it is mostly used between ISPs.

- The best route is determined by the source with the **policy** that it imposes. The path is given by the **best spanning tree**: not the least-cost tree, but the tree that the source decides.
- Each node creates a **path vector** from its immediate neighbours. It contains the **complete path** to each destination, not only the distance. Then it is sent to the neighbours.
- **Equation:** Path(x, y) = best{ Path(x, y), [x + Path(v, y)] } for all neighbours v of x. The operator + means to put x at the beginning of the path.
- **No loops:** if Path(v, y) already includes x, this path is **discarded**.

:::fig Path-vector routing: two spanning trees of A for two policies (red)
type: draw
size: 460 115.6
line 30 63.6 78 99.6 red
line 30 63.6 78 27.6 red
line 78 99.6 78 27.6 cons
line 78 99.6 146 99.6 red
line 78 27.6 146 27.6 red
line 146 99.6 146 27.6 cons
line 146 99.6 194 63.6 red
line 146 27.6 194 63.6 cons
circle 30 63.6 10 thin fill=cream
text 30 58.4 "A" center bold size=7
circle 78 99.6 10 thin fill=cream
text 78 94.4 "B" center bold size=7
circle 78 27.6 10 thin fill=cream
text 78 22.4 "C" center bold size=7
circle 146 99.6 10 thin fill=cream
text 146 94.4 "D" center bold size=7
circle 146 27.6 10 thin fill=cream
text 146 22.4 "E" center bold size=7
circle 194 63.6 10 thin fill=cream
text 194 58.4 "F" center bold size=7
text 112 7 "(a) paths of A with the fewest hops" center bold size=7
line 266 63.6 314 99.6 red
line 266 63.6 314 27.6 red
line 314 99.6 314 27.6 cons
line 314 99.6 382 99.6 cons
line 314 27.6 382 27.6 red
line 382 99.6 382 27.6 red
line 382 99.6 430 63.6 cons
line 382 27.6 430 63.6 red
circle 266 63.6 10 thin fill=cream
text 266 58.4 "A" center bold size=7
circle 314 99.6 10 thin fill=cream
text 314 94.4 "B" center bold size=7
circle 314 27.6 10 thin fill=cream
text 314 22.4 "C" center bold size=7
circle 382 99.6 10 thin fill=cream
text 382 94.4 "D" center bold size=7
circle 382 27.6 10 thin fill=cream
text 382 22.4 "E" center bold size=7
circle 430 63.6 10 thin fill=cream
text 430 58.4 "F" center bold size=7
text 348 7 "(b) policy of A: never pass through B" center bold size=7
:::

| Point | Distance vector | Link state | Path vector |
|---|---|---|---|
| A router tells | Its neighbours about the whole internet | The whole internet about its neighbours | Its neighbours its complete paths |
| Criterion | Least cost | Least cost | Policy |
| Equation | Bellman-Ford | Dijkstra | Best path |
| Loops | Possible (count to infinity) | No | No |
| Protocol | RIP | OSPF | BGP |
| Used | Inside an AS | Inside an AS | Between ASs |

### Program 9: Bellman-Ford and path vector

**Question.** Develop a program to find the shortest path between vertices with the Bellman-Ford and the path-vector routing algorithm.

```
import java.util.Arrays;
class Routing {
    static final int INF = 999;
    static final String N = "ABCDEF";
    static final int[][] LINKS = { {0, 1, 2}, {0, 2, 5}, {1, 2, 2}, {1, 3, 7},
                                   {2, 4, 3}, {3, 4, 1}, {3, 5, 4}, {4, 5, 7} };
    static int[] bellmanFord(int s) {
        int[] d = new int[N.length()];
        Arrays.fill(d, INF);
        d[s] = 0;
        for (int round = 1; round < N.length(); round++)          // V - 1 rounds
            for (int[] e : LINKS) {                               // both directions
                d[e[1]] = Math.min(d[e[1]], d[e[0]] + e[2]);
                d[e[0]] = Math.min(d[e[0]], d[e[1]] + e[2]);
            }
        return d;
    }
    static String[][] pathVector(char avoid) {
        int n = N.length();
        String[][] p = new String[n][n];
        for (int i = 0; i < n; i++) { Arrays.fill(p[i], ""); p[i][i] = "" + N.charAt(i); }
        boolean changed = true;
        while (changed) {
            changed = false;
            for (int[] e : LINKS)
                for (int k = 0; k < 2; k++) {
                    int x = e[k], v = e[1 - k];                   // v sends its paths to x
                    for (int y = 0; y < n; y++) {
                        String path = p[v][y];
                        if (path.isEmpty()) continue;
                        if (path.indexOf(N.charAt(x)) >= 0) continue;      // loop
                        if (v != y && N.charAt(v) == avoid) continue;      // policy
                        if (p[x][y].isEmpty() || path.length() + 1 < p[x][y].length()) {
                            p[x][y] = N.charAt(x) + path;
                            changed = true;
                        }
                    }
                }
        }
        return p;
    }
    public static void main(String[] args) {
        int[] d = bellmanFord(0);
        System.out.println("Bellman-Ford, least costs from A:");
        for (int i = 0; i < d.length; i++) System.out.print(" " + N.charAt(i) + "=" + d[i]);
        System.out.println("\nPath vector, paths from A (fewest hops):");
        System.out.println(" " + Arrays.toString(pathVector('-')[0]));
        System.out.println("Policy: do not pass through B:");
        System.out.println(" " + Arrays.toString(pathVector('B')[0]));
    }
}
```

**Output:**

```
Bellman-Ford, least costs from A:
 A=0 B=2 C=4 D=8 E=7 F=12
Path vector, paths from A (fewest hops):
 [A, AB, AC, ABD, ACE, ABDF]
Policy: do not pass through B:
 [A, AB, AC, ACED, ACE, ACEF]
```

# 3.10 Unicast Routing Protocols

## 3.10.1 The structure of the Internet

The Internet is too large for one routing protocol, for two reasons: **scalability** (the tables would be huge, the search slow, and the updates a lot of traffic) and **administrative issues** (each ISP wants to control its own network). So each ISP is an **autonomous system (AS)**. This is **hierarchical routing**.

- **Intradomain routing (interior gateway protocol, IGP):** inside an AS. Each AS can choose its own: **RIP** or **OSPF**.
- **Interdomain routing (exterior gateway protocol, EGP):** between ASs; the same everywhere: **BGP**.
- Each AS has a 16-bit number (**ASN**) from ICANN. **Stub AS:** one connection to another AS. **Multihomed AS:** more than one connection, but no transit traffic. **Transit AS:** connected to several ASs and allows traffic to pass through.

## 3.10.2 Routing Information Protocol (RIP)

**RIP** is an intradomain protocol based on **distance-vector routing**.

- **Hop count:** the cost is the number of **networks (subnets)** that a packet must travel through to reach the destination, without the network of the source host, but with the destination network. The maximum is **15**; **16 means infinity**. So RIP is only for small ASs.
- It advertises the cost to reach **networks**, not nodes.
- **Forwarding table:** three columns: destination network, next router, cost in hops.

:::fig Hop counts of RIP from R1, R2 and R3 to the network N4
type: draw
size: 460 109.5
poly 84.0 60 83.9 61.4 83.5 62.7 82.8 64 81.9 65.3 80.8 66.5 79.4 67.6 77.8 68.7 76.1 69.7 74.1 70.5 72.0 71.3 69.8 71.9 67.4 72.4 65.0 72.7 62.5 72.9 60.0 73 57.5 72.9 55.0 72.7 52.6 72.4 50.2 71.9 48.0 71.3 45.9 70.5 43.9 69.7 42.2 68.7 40.6 67.6 39.2 66.5 38.1 65.3 37.2 64 36.5 62.7 36.1 61.4 36.0 60 36.1 58.6 36.5 57.3 37.2 56 38.1 54.7 39.2 53.5 40.6 52.4 42.2 51.3 43.9 50.3 45.9 49.5 48.0 48.7 50.2 48.1 52.6 47.6 55.0 47.3 57.5 47.1 60.0 47 62.5 47.1 65.0 47.3 67.4 47.6 69.8 48.1 72.0 48.7 74.1 49.5 76.1 50.3 77.8 51.3 79.4 52.4 80.8 53.5 81.9 54.7 82.8 56 83.5 57.3 83.9 58.6 thin fill=blue
text 60 54.9 "N1" center bold size=7.2
poly 189.0 60 188.9 61.4 188.5 62.7 187.8 64 186.9 65.3 185.8 66.5 184.4 67.6 182.8 68.7 181.1 69.7 179.1 70.5 177.0 71.3 174.8 71.9 172.4 72.4 170.0 72.7 167.5 72.9 165.0 73 162.5 72.9 160.0 72.7 157.6 72.4 155.2 71.9 153.0 71.3 150.9 70.5 148.9 69.7 147.2 68.7 145.6 67.6 144.2 66.5 143.1 65.3 142.2 64 141.5 62.7 141.1 61.4 141.0 60 141.1 58.6 141.5 57.3 142.2 56 143.1 54.7 144.2 53.5 145.6 52.4 147.2 51.3 148.9 50.3 150.9 49.5 153.0 48.7 155.2 48.1 157.6 47.6 160.0 47.3 162.5 47.1 165.0 47 167.5 47.1 170.0 47.3 172.4 47.6 174.8 48.1 177.0 48.7 179.1 49.5 181.1 50.3 182.8 51.3 184.4 52.4 185.8 53.5 186.9 54.7 187.8 56 188.5 57.3 188.9 58.6 thin fill=blue
text 165 54.9 "N2" center bold size=7.2
poly 294.0 60 293.9 61.4 293.5 62.7 292.8 64 291.9 65.3 290.8 66.5 289.4 67.6 287.8 68.7 286.1 69.7 284.1 70.5 282.0 71.3 279.8 71.9 277.4 72.4 275.0 72.7 272.5 72.9 270.0 73 267.5 72.9 265.0 72.7 262.6 72.4 260.2 71.9 258.0 71.3 255.9 70.5 253.9 69.7 252.2 68.7 250.6 67.6 249.2 66.5 248.1 65.3 247.2 64 246.5 62.7 246.1 61.4 246.0 60 246.1 58.6 246.5 57.3 247.2 56 248.1 54.7 249.2 53.5 250.6 52.4 252.2 51.3 253.9 50.3 255.9 49.5 258.0 48.7 260.2 48.1 262.6 47.6 265.0 47.3 267.5 47.1 270.0 47 272.5 47.1 275.0 47.3 277.4 47.6 279.8 48.1 282.0 48.7 284.1 49.5 286.1 50.3 287.8 51.3 289.4 52.4 290.8 53.5 291.9 54.7 292.8 56 293.5 57.3 293.9 58.6 thin fill=blue
text 270 54.9 "N3" center bold size=7.2
poly 399.0 60 398.9 61.4 398.5 62.7 397.8 64 396.9 65.3 395.8 66.5 394.4 67.6 392.8 68.7 391.1 69.7 389.1 70.5 387.0 71.3 384.8 71.9 382.4 72.4 380.0 72.7 377.5 72.9 375.0 73 372.5 72.9 370.0 72.7 367.6 72.4 365.2 71.9 363.0 71.3 360.9 70.5 358.9 69.7 357.2 68.7 355.6 67.6 354.2 66.5 353.1 65.3 352.2 64 351.5 62.7 351.1 61.4 351.0 60 351.1 58.6 351.5 57.3 352.2 56 353.1 54.7 354.2 53.5 355.6 52.4 357.2 51.3 358.9 50.3 360.9 49.5 363.0 48.7 365.2 48.1 367.6 47.6 370.0 47.3 372.5 47.1 375.0 47 377.5 47.1 380.0 47.3 382.4 47.6 384.8 48.1 387.0 48.7 389.1 49.5 391.1 50.3 392.8 51.3 394.4 52.4 395.8 53.5 396.9 54.7 397.8 56 398.5 57.3 398.9 58.6 thin fill=blue
text 375 54.9 "N4" center bold size=7.2
circle 112 60 11 thin fill=cream
text 112 54.8 "R1" center bold size=7
line 84 60 101 60 thin
line 123 60 141 60 thin
circle 217 60 11 thin fill=cream
text 217 54.8 "R2" center bold size=7
line 189 60 206 60 thin
line 228 60 246 60 thin
circle 322 60 11 thin fill=cream
text 322 54.8 "R3" center bold size=7
line 294 60 311 60 thin
line 333 60 351 60 thin
poly 7 88.5 49 88.5 49 103.5 7 103.5 thin fill=green
text 28 93.6 "source" center size=6.6
line 38 88 50 72 thin
poly 396 88.5 444 88.5 444 103.5 396 103.5 thin fill=green
text 420 93.7 "destination" center size=6.4
line 408 88 390 71 thin
arrow 322 38 375 38 red
text 317 33 "1 hop: N4" right size=6.6
arrow 217 25 375 25 red
text 212 20 "2 hops: N3, N4" right size=6.6
arrow 112 12 375 12 red
text 107 7 "3 hops: N2, N3, N4" right size=6.6
:::

- **Implementation:** RIP is a process that uses **UDP** on the well-known port **520**. RIP messages are encapsulated in UDP datagrams, and these in IP datagrams.
- **Two types of messages:** a **request** is sent by a router that has just come up or has entries that timed out. A **response (update)** is **solicited** (answer to a request) or **unsolicited** (every 30 seconds, or after a change).

**RIP algorithm.** When a router receives a response message from a neighbour:

1. It adds **one hop** to each cost and changes the next-router field to the address of the sender.
2. If the route is **not in the old table**, it is added.
3. If the new cost is **lower** than the old one, the new route is selected.
4. If the cost is **higher**, but the next router is the **same** in the old table, the new route is selected (the situation has changed there).
5. Otherwise the old route is kept. The table is sorted by the longest prefix first.

:::note Example 10 (RIP update)
Router R1 has the table: net 1, 1 hop, direct; net 2, 4 hops via C; net 3, 5 hops via B; net 4, 3 hops via C. It receives from C: net 2, 5; net 3, 2; net 4, 3; net 5, 1. Find the new table.
Add one hop: net 2, 6; net 3, 3; net 4, 4; net 5, 2, all via C.
| Network | Old | From C | Reason | New |
|---|---|---|---|---|
| net 1 | 1, direct | - | no news | **1, direct** |
| net 2 | 4, C | 6, C | same next router: take the new value | **6, C** |
| net 3 | 5, B | 3, C | lower cost | **3, C** |
| net 4 | 3, C | 4, C | same next router: take the new value | **4, C** |
| net 5 | - | 2, C | new route | **2, C** |
:::

| Timer | Value | Use |
|---|---|---|
| **Periodic** | 25 to 35 s (random, about 30 s) | Sends the regular update messages |
| **Expiration** | 180 s | Validity of a route; if there is no update, the cost is set to 16 |
| **Garbage collection** | 120 s | The invalid route is still advertised with the cost 16; then it is deleted |

**Performance:** the message format is simple and the traffic is only local. The **convergence** can be slow in a large domain. **Robustness:** every router depends on the whole knowledge of its neighbours, so one corrupted router can affect all.

## 3.10.3 Open Shortest Path First (OSPF)

**OSPF** is an intradomain protocol based on **link-state routing**. It is an **open** protocol: its specification is a public document.

- **Metric:** the cost of reaching a destination from the host is calculated from the source router to the destination network. Each link can have a **weight** based on the throughput, the round-trip time, the reliability, or the hop count. Different types of service can have different weights.
- **Forwarding tables** are made with Dijkstra's algorithm.
- **Areas:** flooding in a large AS makes much traffic. So the AS is divided into small **areas**, each an independent domain for flooding. One area is the **backbone area (area 0)**; all others are connected to it. An **area border router** summarizes the information of its area and sends it to the backbone.

:::fig Areas in OSPF
type: draw
size: 460 135
poly 8 7 452 7 452 129 8 129 dash
text 16 116.4 "Autonomous system" left bold size=7
poly 350.0 101 349.3 102.8 347.4 104.5 344.1 106.3 339.6 107.9 333.9 109.5 327.1 111 319.2 112.4 310.3 113.6 300.5 114.8 290.0 115.7 278.8 116.5 267.1 117.2 254.9 117.6 242.5 117.9 230.0 118 217.5 117.9 205.1 117.6 192.9 117.2 181.2 116.5 170.0 115.7 159.5 114.8 149.7 113.6 140.8 112.4 132.9 111 126.1 109.5 120.4 107.9 115.9 106.3 112.6 104.5 110.7 102.8 110.0 101 110.7 99.2 112.6 97.5 115.9 95.7 120.4 94.1 126.1 92.5 132.9 91 140.8 89.6 149.7 88.4 159.5 87.2 170.0 86.3 181.2 85.5 192.9 84.8 205.1 84.4 217.5 84.1 230.0 84 242.5 84.1 254.9 84.4 267.1 84.8 278.8 85.5 290.0 86.3 300.5 87.2 310.3 88.4 319.2 89.6 327.1 91 333.9 92.5 339.6 94.1 344.1 95.7 347.4 97.5 349.3 99.2 thin fill=cream
text 230 100.4 "Area 0 (backbone)" center bold size=7.2
poly 147.0 33 146.7 35.1 145.6 37.2 144.0 39.2 141.6 41.1 138.7 43 135.2 44.8 131.1 46.4 126.5 47.9 121.4 49.2 116.0 50.3 110.2 51.3 104.2 52 97.9 52.6 91.5 52.9 85.0 53 78.5 52.9 72.1 52.6 65.8 52 59.8 51.3 54.0 50.3 48.6 49.2 43.5 47.9 38.9 46.4 34.8 44.8 31.3 43 28.4 41.1 26.0 39.2 24.4 37.2 23.3 35.1 23.0 33 23.3 30.9 24.4 28.8 26.0 26.8 28.4 24.9 31.3 23 34.8 21.2 38.9 19.6 43.5 18.1 48.6 16.8 54.0 15.7 59.8 14.7 65.8 14 72.1 13.4 78.5 13.1 85.0 13 91.5 13.1 97.9 13.4 104.2 14 110.2 14.7 116.0 15.7 121.4 16.8 126.5 18.1 131.1 19.6 135.2 21.2 138.7 23 141.6 24.9 144.0 26.8 145.6 28.8 146.7 30.9 thin fill=blue
text 85 22.4 "Area 1" center bold size=7.2
circle 59 41 5 thin fill=cream
text 59 35.8 "" center bold size=7
circle 111 41 5 thin fill=cream
text 111 35.8 "" center bold size=7
poly 292.0 33 291.7 35.1 290.6 37.2 289.0 39.2 286.6 41.1 283.7 43 280.2 44.8 276.1 46.4 271.5 47.9 266.4 49.2 261.0 50.3 255.2 51.3 249.2 52 242.9 52.6 236.5 52.9 230.0 53 223.5 52.9 217.1 52.6 210.8 52 204.8 51.3 199.0 50.3 193.6 49.2 188.5 47.9 183.9 46.4 179.8 44.8 176.3 43 173.4 41.1 171.0 39.2 169.4 37.2 168.3 35.1 168.0 33 168.3 30.9 169.4 28.8 171.0 26.8 173.4 24.9 176.3 23 179.8 21.2 183.9 19.6 188.5 18.1 193.6 16.8 199.0 15.7 204.8 14.7 210.8 14 217.1 13.4 223.5 13.1 230.0 13 236.5 13.1 242.9 13.4 249.2 14 255.2 14.7 261.0 15.7 266.4 16.8 271.5 18.1 276.1 19.6 280.2 21.2 283.7 23 286.6 24.9 289.0 26.8 290.6 28.8 291.7 30.9 thin fill=blue
text 230 22.4 "Area 2" center bold size=7.2
circle 204 41 5 thin fill=cream
text 204 35.8 "" center bold size=7
circle 256 41 5 thin fill=cream
text 256 35.8 "" center bold size=7
poly 437.0 33 436.7 35.1 435.6 37.2 434.0 39.2 431.6 41.1 428.7 43 425.2 44.8 421.1 46.4 416.5 47.9 411.4 49.2 406.0 50.3 400.2 51.3 394.2 52 387.9 52.6 381.5 52.9 375.0 53 368.5 52.9 362.1 52.6 355.8 52 349.8 51.3 344.0 50.3 338.6 49.2 333.5 47.9 328.9 46.4 324.8 44.8 321.3 43 318.4 41.1 316.0 39.2 314.4 37.2 313.3 35.1 313.0 33 313.3 30.9 314.4 28.8 316.0 26.8 318.4 24.9 321.3 23 324.8 21.2 328.9 19.6 333.5 18.1 338.6 16.8 344.0 15.7 349.8 14.7 355.8 14 362.1 13.4 368.5 13.1 375.0 13 381.5 13.1 387.9 13.4 394.2 14 400.2 14.7 406.0 15.7 411.4 16.8 416.5 18.1 421.1 19.6 425.2 21.2 428.7 23 431.6 24.9 434.0 26.8 435.6 28.8 436.7 30.9 thin fill=blue
text 375 22.4 "Area 3" center bold size=7.2
circle 349 41 5 thin fill=cream
text 349 35.8 "" center bold size=7
circle 401 41 5 thin fill=cream
text 401 35.8 "" center bold size=7
line 150 97 105 51 navy
poly 98.5 65 156.5 65 156.5 79 98.5 79 thin fill=green
text 127.5 69.8 "border router" center size=6
line 230 91 230 51 navy
poly 201 62 259 62 259 76 201 76 thin fill=green
text 230 66.8 "border router" center size=6
line 310 97 355 51 navy
poly 303.5 65 361.5 65 361.5 79 303.5 79 thin fill=green
text 332.5 69.8 "border router" center size=6
poly 361 95.5 423 95.5 423 110.5 361 110.5 thin fill=pink
text 392 100.8 "AS boundary" center size=6.2
line 349 101 361 103 navy
arrow 423 103 456 103 navy
text 440 88.4 "to other ASs" right size=6
:::

| Advertisement | What it announces |
|---|---|
| **Router link** | The existence of a router as a node: transient link, stub link, point-to-point link |
| **Network link** | The network as a node; done by the **designated router** |
| **Summary link to network** | By an area border router: a network of another area |
| **Summary link to AS** | By an AS boundary router: the existence of the router to other ASs |
| **External link** | By an AS boundary router: a single network outside the AS |

**Implementation:** OSPF runs at the network layer and uses the service of **IP** directly (protocol field **89**). Five types of messages:

1. **Hello:** the router introduces itself to its neighbours and announces all its neighbours.
2. **Database description:** the answer to hello for a router that joins for the first time; an outline of the LSDB.
3. **Link-state request:** asks for a specific link state.
4. **Link-state update:** the main message, which builds the LSDB (router, network, summary and external links).
5. **Link-state acknowledgement:** creates reliability, because each router must acknowledge an update.

**Performance:** the messages are more complex and need more memory. The **convergence is fast**. **Robustness:** each router is independent after it has the LSDB, so a failure of one router affects the others less than in RIP.

## 3.10.4 Border Gateway Protocol (BGP)

**BGP4** is the only interdomain protocol used in the Internet today. It is based on the **path-vector** algorithm and provides information about the **reachability** of networks.

:::fig External and internal BGP sessions
type: draw
size: 460 107
poly 18 7 142 7 142 101 18 101 dash
text 80 86.4 "AS 1" center bold size=7.4
poly 168 7 292 7 292 101 168 101 dash
text 230 86.4 "AS 2" center bold size=7.4
poly 318 7 442 7 442 101 318 101 dash
text 380 86.4 "AS 3" center bold size=7.4
line 48 65 112 43 dash
line 198 43 230 69 dash
line 230 69 262 43 dash
line 198 43 262 43 dash
line 348 43 412 65 dash
line 112 43 198 43 red
text 155 47.4 "eBGP" center bold size=6.6
line 262 43 348 43 red
text 305 47.4 "eBGP" center bold size=6.6
circle 48 65 11 thin fill=cream
text 48 59.8 "R1" center bold size=7
circle 112 43 11 thin fill=pink
text 112 37.8 "R2" center bold size=7
circle 198 43 11 thin fill=pink
text 198 37.8 "R3" center bold size=7
circle 230 69 11 thin fill=cream
text 230 63.8 "R4" center bold size=7
circle 262 43 11 thin fill=pink
text 262 37.8 "R5" center bold size=7
circle 348 43 11 thin fill=pink
text 348 37.8 "R6" center bold size=7
circle 412 65 11 thin fill=cream
text 412 59.8 "R7" center bold size=7
text 230 14.4 "dashed: iBGP sessions" center size=6.6
text 80 14.4 "red nodes: border routers" center size=6.4
:::

- **External BGP (eBGP):** runs on each **border router**, the router at the edge of an AS. Two border routers of different ASs form a pair, a **session**, over a **TCP** connection on port **179**.
- **Internal BGP (iBGP):** runs on all routers inside an AS. Each router has a session with every other router: n(n − 1)/2 sessions in a full mesh. It spreads the information about other ASs inside the AS.
- The collection of all the information makes the **path table** of each router: networks, next router, AS path.
- **Injection into intradomain routing:** in a stub AS the border router adds a **default entry**. In a transit AS the border routers inject the whole path tables into the tables of OSPF or RIP; the cost is set to the cost of reaching the first AS on the path.

**Path attributes:** each destination has up to seven attributes.

| Attribute | Meaning |
|---|---|
| **ORIGIN** | Source of the information: 1 = from RIP or OSPF, 2 = from BGP, 3 = unknown |
| **AS-PATH** | The list of ASs through which the destination can be reached; it prevents loops |
| **NEXT-HOP** | The next router to which the packet should be forwarded |
| **MULTI-EXIT-DISC** | Discriminates among several exit paths (local, like a cost) |
| **LOCAL-PREF** | The preference given by the organization; the highest value wins |
| **ATOMIC-AGGREGATE** | The destination prefix is not an aggregate |
| **AGGREGATOR** | The prefix is an aggregate; gives the last AS that did it |

**Route selection:** highest **LOCAL-PREF**, then the shortest **AS-PATH**, then the lowest MULTI-EXIT-DISC, then an external source (eBGP) before an internal one, then the least cost NEXT-HOP, then the lowest BGP identifier.

**Four types of messages:** **open** (creates a neighbourhood relationship), **update** (the heart of BGP: withdraws destinations or announces a route), **keepalive** (sent regularly to tell that the router is alive) and **notification** (an error, or closing the session).

| Point | RIP | OSPF | BGP |
|---|---|---|---|
| Type | Intradomain | Intradomain | Interdomain |
| Algorithm | Distance vector | Link state | Path vector |
| Metric | Hop count, at most 15 | Cost (weight) | Policy, path attributes |
| Transport | UDP port 520 | IP, protocol 89 | TCP port 179 |
| Convergence | Slow | Fast | Speed is not critical; messages like OSPF |
| Size | Small AS | Large AS with areas | The whole Internet |

# 3.11 Multicast Routing: MOSPF

**Multicasting:** one source and a **group** of destinations. The destination address is a **group address** (224.0.0.0/4). A multicast router may send copies of a packet through more than one interface. Applications: access to distributed databases, dissemination of information, teleconferencing, distance learning.

| Unicasting | Multicasting | Broadcasting |
|---|---|---|
| One source, one destination | One source, a group of destinations | One source, all hosts |
| One interface of the router | One or more interfaces | All interfaces; not allowed in the Internet |

**Two kinds of trees:** a **source-based tree** (each router needs a tree for each combination of source and group) and a **group-shared tree** (one router, the core or rendezvous router, is the root for the whole group).

**Multicast Open Shortest Path First (MOSPF)** is the extension of OSPF to multicast routing. It uses the **source-based tree** approach. Each router needs, besides the link-state database, another database that shows which interface has an active member of each group (collected with **IGMP**). The information is flooded with a new **group-membership** LSP.

**Steps of a router to forward a multicast packet with the source S and the group G:**

1. It uses **Dijkstra's algorithm** to make a shortest-path tree with **S as the root** and all destinations in the internet as leaves. (In unicast routing, the router itself is the root.)
2. It finds **itself** in this tree, and takes the **subtree** with itself as the root.
3. This is a broadcast subtree. Because of the group memberships it **prunes** the branches without members of G: a multicast subtree remains.
4. It forwards the packet out of the interfaces that are branches of the multicast subtree. The result is stored in a cache for the next packets.

:::fig MOSPF at the router R2: only R4 has members of the group (green)
type: draw
size: 460 119.6
line 22 103.6 22 67.6 red
line 22 67.6 70 67.6 red
line 22 67.6 22 29.6 red
line 70 67.6 70 29.6 red
line 70 67.6 120 67.6 red
line 120 67.6 120 29.6 red
line 22 29.6 70 29.6 cons
line 70 29.6 120 29.6 cons
circle 22 103.6 10 thin fill=blue
text 22 98.4 "S" center bold size=7
circle 22 67.6 10 thin fill=cream
text 22 62.4 "R1" center bold size=7
circle 70 67.6 10 thin fill=cream
text 70 62.4 "R2" center bold size=7
circle 22 29.6 10 thin fill=cream
text 22 24.4 "R3" center bold size=7
circle 70 29.6 10 thin fill=green
text 70 24.4 "R4" center bold size=7
circle 120 67.6 10 thin fill=cream
text 120 62.4 "R5" center bold size=7
circle 120 29.6 10 thin fill=cream
text 120 24.4 "R6" center bold size=7
text 72 7 "(a) tree with the root S" center bold size=6.8
line 226 67.6 226 29.6 red
line 226 67.6 276 67.6 red
line 276 67.6 276 29.6 red
circle 226 67.6 10 thin fill=cream
text 226 62.4 "R2" center bold size=7
circle 226 29.6 10 thin fill=green
text 226 24.4 "R4" center bold size=7
circle 276 67.6 10 thin fill=cream
text 276 62.4 "R5" center bold size=7
circle 276 29.6 10 thin fill=cream
text 276 24.4 "R6" center bold size=7
text 228 7 "(b) subtree of R2" center bold size=6.8
line 378 67.6 378 29.6 red
circle 378 67.6 10 thin fill=cream
text 378 62.4 "R2" center bold size=7
circle 378 29.6 10 thin fill=green
text 378 24.4 "R4" center bold size=7
text 380 7 "(c) after pruning" center bold size=6.8
:::

MOSPF is **data-driven**: the tree is calculated when the first packet arrives. Because all routers have the same LSDB, they make the same shortest-path tree, so no packet arrives twice.

:::note Common mistakes in this module
- Mixing routing (making the table) and forwarding (using the table).
- Giving the network address to a host. The first address is the network and the last one is the broadcast address.
- Writing the fragmentation offset in bytes. It is in units of 8 bytes.
- Saying that routers reassemble fragments. Only the destination host does it.
- Starting subnetting with the smallest subnet. Start with the largest.
- Forgetting to add one hop to the received costs in RIP, or keeping an old lower cost although the same next router now reports a higher one.
- Saying that RIP uses TCP. RIP uses UDP (520), OSPF uses IP (89), BGP uses TCP (179).
- In MOSPF, making the tree with the router as the root. The root is the source of the packet.
:::

# 3.12 Practice (with answers)

:::panel
1. **How many addresses does a /26 block have?** 2^{6} = 64.
2. **What is the class of 200.14.9.3?** Class C (first byte between 192 and 223).
3. **What is the mask of /20?** 255.255.240.0.
4. **A datagram has HLEN = 8. How long is the header?** 8 × 4 = 32 bytes.
5. **A fragment has the offset 200 and 800 data bytes. What are its first and last byte?** First 200 × 8 = 1600; last 1600 + 800 − 1 = 2399.
6. **How long is the base header of IPv6?** 40 bytes.
7. **Which hop count is infinity in RIP?** 16.
8. **Which protocol runs on TCP port 179?** BGP.
9. **Find the first address of 14.12.72.8/24.** 14.12.72.0.
10. **How many sessions does iBGP need for 5 routers?** 5 × 4/2 = 10.
:::

# Quick Revision

:::panel
- Network layer: packetizing, routing, forwarding. Datagram: destination address; virtual circuit: label.
- IPv4 address: 32 bits, prefix and suffix. N = 2^{32−n}; first: suffix all 0; last: suffix all 1.
- Classes: A 0 to 127, B 128 to 191, C 192 to 223, D multicast, E reserved.
- IPv4 header 20 to 60 bytes; fragmentation: identification, flags, offset in units of 8 bytes.
- IPv6: 128 bits, 40-byte base header, extension headers, no checksum, only the source fragments.
- DV: D_{xy} = min(c_{xa} + D_{ay}); neighbours; count to infinity; split horizon, poisoned reverse.
- LS: LSDB, flooding of LSPs, Dijkstra. PV: policy, complete paths, no loops.
- RIP: hops, 16 = infinity, UDP 520, 30 s. OSPF: areas, five messages, IP 89. BGP: eBGP, iBGP, TCP 179.
- MOSPF: source-based tree; Dijkstra with the source as the root, then pruning.
:::

# 3.13 Important Exam Questions

:::panel
1. Explain the services of the network layer. Compare routing and forwarding.
2. Explain the datagram and the virtual-circuit approach at the network layer.
3. Explain classful addressing. What is address depletion?
4. Explain classless addressing. Find the first address, the last address and the number of addresses of a given block.
5. Divide a given block into subnets. Explain address aggregation.
6. Explain DHCP and NAT.
7. Explain the format of the IPv4 datagram with a diagram.
8. Explain fragmentation in IPv4. Find the fragments for a given MTU.
9. Explain the format of the IPv6 datagram and its extension headers. Compare IPv4 and IPv6.
10. Explain distance-vector routing with the Bellman-Ford equation and an example.
11. What is the count-to-infinity problem? Explain split horizon and poisoned reverse.
12. Explain link-state routing. Apply Dijkstra's algorithm to a given graph.
13. Explain path-vector routing.
14. Explain RIP: hop count, messages, algorithm and timers.
15. Explain OSPF: metric, areas and messages.
16. Explain BGP: eBGP, iBGP, path attributes and messages. Compare RIP, OSPF and BGP.
17. Explain the multicast routing protocol MOSPF.
:::
