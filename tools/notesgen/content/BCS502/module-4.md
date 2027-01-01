---
code: BCS502
subject: Computer Networks
scheme: VTU 2022 Scheme
module: 4
title: Transport Layer
syllabus: Introduction to transport layer: introduction, transport-layer protocols: introduction, user datagram protocol, transmission control protocol: services, features, segments, TCP connections, flow control, error control, congestion control. (Text: Behrouz A. Forouzan, Data Communications and Networking, 5th edition, chapters 23.1, 23.2, 24.1 to 24.3.4, 24.3.6 to 24.3.9) 
---

# 4.1 Introduction to the Transport Layer

The **transport layer** is between the network layer and the application layer. It provides **process-to-process** communication between two application layers, one at the local host and one at the remote host. The connection between them is **logical**.

## 4.1.1 Process-to-process communication

A **process** is a running program of the application layer that uses the services of the transport layer. The network layer delivers a packet only to the right **host**. This is not complete: the packet must be given to the correct **process**.

:::fig Process-to-process delivery: from process P2 to process P5
type: draw
size: 460 115
poly 10 20.1 130 20.1 130 104.1 10 104.1 thin fill=white
text 70 89.5 "Client host" center bold size=7.2
poly 330 20.1 450 20.1 450 104.1 330 104.1 thin fill=white
text 390 89.5 "Server host" center bold size=7.2
circle 40 70.1 11 thin fill=blue
text 40 64.9 "P1" center bold size=7
circle 70 70.1 11 thin fill=green
text 70 64.9 "P2" center bold size=7
circle 100 70.1 11 thin fill=blue
text 100 64.9 "P3" center bold size=7
circle 360 70.1 11 thin fill=blue
text 360 64.9 "P4" center bold size=7
circle 390 70.1 11 thin fill=green
text 390 64.9 "P5" center bold size=7
circle 420 70.1 11 thin fill=blue
text 420 64.9 "P6" center bold size=7
poly 14 28.1 126 28.1 126 44.1 14 44.1 thin fill=cream
text 70 33.7 "transport layer" center size=6.8
poly 334 28.1 446 28.1 446 44.1 334 44.1 thin fill=cream
text 390 33.7 "transport layer" center size=6.8
poly 278.0 46.1 277.7 48.2 277.0 50.3 275.7 52.3 273.9 54.2 271.6 56.1 268.8 57.9 265.7 59.5 262.1 61 258.2 62.3 254.0 63.4 249.5 64.4 244.8 65.1 240.0 65.7 235.0 66 230.0 66.1 225.0 66 220.0 65.7 215.2 65.1 210.5 64.4 206.0 63.4 201.8 62.3 197.9 61 194.3 59.5 191.2 57.9 188.4 56.1 186.1 54.2 184.3 52.3 183.0 50.3 182.3 48.2 182.0 46.1 182.3 44 183.0 41.9 184.3 39.9 186.1 38 188.4 36.1 191.2 34.3 194.3 32.7 197.9 31.2 201.8 29.9 206.0 28.8 210.5 27.8 215.2 27.1 220.0 26.5 225.0 26.2 230.0 26.1 235.0 26.2 240.0 26.5 244.8 27.1 249.5 27.8 254.0 28.8 258.2 29.9 262.1 31.2 265.7 32.7 268.8 34.3 271.6 36.1 273.9 38 275.7 39.9 277.0 41.9 277.7 44 thin fill=grey
text 230 41 "Internet" center bold size=7.2
line 130 46.1 182 46.1 thick
line 278 46.1 330 46.1 thick
pline 70.0 59.1 70.0 46.1 red
pline 390.0 59.1 390.0 46.1 red
arrow 160 12.1 130 12.1 navy
arrow 300 12.1 330 12.1 navy
text 230 7 "network layer: host to host" center size=6.8
arrow 158 108.1 82 108.1 red
arrow 302 108.1 378 108.1 red
text 230 103 "transport layer: process to process" center size=6.8
:::

## 4.1.2 Addressing: port numbers

The most common way is the **client-server paradigm**. A process on the local host, the **client**, needs services from a process on the remote host, the **server**. Both have the same name (for example *daytime*). A host can run several programs at the same time, so we need an address for the process: the **port number**, a 16-bit integer from 0 to **65 535**.

- The client program uses an **ephemeral (temporary) port number**, which should be greater than 1023.
- The server process uses a **well-known port number**. If it were chosen at random, the client would not know it.

:::fig Ranges of the port numbers (not to scale)
type: draw
size: 460 49.6
poly 24 21.6 108 21.6 108 43.6 24 43.6 thin fill=pink
text 66 29.9 "Well-known" center bold size=7.4
text 66 7 "0 to 1023" center size=6.8
poly 108 21.6 298 21.6 298 43.6 108 43.6 thin fill=blue
text 203 29.9 "Registered" center bold size=7.4
text 203 7 "1024 to 49 151" center size=6.8
poly 298 21.6 438 21.6 438 43.6 298 43.6 thin fill=green
text 368 29.9 "Dynamic or private" center bold size=7.4
text 368 7 "49 152 to 65 535" center size=6.8
:::

| ICANN range | Ports | Use |
|---|---|---|
| **Well-known** | 0 to 1023 | Assigned and controlled by ICANN |
| **Registered** | 1024 to 49 151 | Not assigned, only registered with ICANN to prevent duplication |
| **Dynamic (private)** | 49 152 to 65 535 | Neither controlled nor registered; temporary or private ports |

**Socket address:** the combination of an **IP address and a port number**. A pair of socket addresses, one of the client and one of the server, is needed for a connection.

## 4.1.3 Encapsulation, multiplexing and demultiplexing

- **Encapsulation** happens at the sender: the process passes the message and a pair of socket addresses to the transport layer, which adds its header. The packets are called **segments** (TCP), **user datagrams** (UDP) or packets (SCTP). **Decapsulation** happens at the receiver.
- **Multiplexing (many to one):** the transport layer of the source accepts messages from several processes.
- **Demultiplexing (one to many):** the transport layer of the destination delivers each message to the right process, with the help of the port number.

:::fig TCP demultiplexing uses four values: source and destination address and port
type: draw
size: 460 134.4
poly 6 88 90 88 90 110 6 110 thin fill=blue
text 48 100.9 "client A" center bold size=6.8
text 48 92.3 "port 51000" center bold size=6.8
poly 6 16 90 16 90 38 6 38 thin fill=lav
text 48 28.9 "client B" center bold size=6.8
text 48 20.3 "port 51000" center bold size=6.8
poly 237 7 427 7 427 119 237 119 thin fill=grey
text 332 122.4 "web server C" center bold size=7
poly 419 99 418.6 100.6 417.6 102.1 415.9 103.6 413.5 105 410.5 106.3 407 107.5 403 108.5 398.5 109.4 393.7 110.1 388.6 110.6 383.4 110.9 378 111 372.6 110.9 367.4 110.6 362.3 110.1 357.5 109.4 353 108.5 349 107.5 345.5 106.3 342.5 105 340.1 103.6 338.4 102.1 337.4 100.6 337 99 337.4 97.4 338.4 95.9 340.1 94.4 342.5 93 345.5 91.7 349 90.5 353 89.5 357.5 88.6 362.3 87.9 367.4 87.4 372.6 87.1 378 87 383.4 87.1 388.6 87.4 393.7 87.9 398.5 88.6 403 89.5 407 90.5 410.5 91.7 413.5 93 415.9 94.4 417.6 95.9 418.6 97.4 thin fill=blue
text 378 96.6 "socket for A" center bold size=6.6
poly 419 27 418.6 28.6 417.6 30.1 415.9 31.6 413.5 33 410.5 34.3 407 35.5 403 36.5 398.5 37.4 393.7 38.1 388.6 38.6 383.4 38.9 378 39 372.6 38.9 367.4 38.6 362.3 38.1 357.5 37.4 353 36.5 349 35.5 345.5 34.3 342.5 33 340.1 31.6 338.4 30.1 337.4 28.6 337 27 337.4 25.4 338.4 23.9 340.1 22.4 342.5 21 345.5 19.7 349 18.5 353 17.5 357.5 16.6 362.3 15.9 367.4 15.4 372.6 15.1 378 15 383.4 15.1 388.6 15.4 393.7 15.9 398.5 16.6 403 17.5 407 18.5 410.5 19.7 413.5 21 415.9 22.4 417.6 23.9 418.6 25.4 thin fill=lav
text 378 24.6 "socket for B" center bold size=6.6
poly 248 43 304 43 304 83 248 83 thin fill=cream
text 276 64.9 "demulti-" center bold size=6.8
text 276 56.3 "plexing" center bold size=6.8
arrow 90 97 248 71 navy
arrow 90 29 248 55 navy
arrow 304 69 352.1 88.5 navy
arrow 304 57 352.1 37.5 navy
text 166 92.4 "(A, 51000, C, 80)" center size=6.4
text 166 26.4 "(B, 51000, C, 80)" center size=6.4
:::

## 4.1.4 Flow control

If the items are produced faster than they can be consumed, the consumer can be overwhelmed and must discard some of them.

- **Pushing:** the sender delivers the items whenever they are produced. Flow control **is needed**.
- **Pulling:** the items are delivered after the consumer has requested them. Flow control is **not needed**.

There are four entities: sender process, sender transport layer, receiver transport layer, receiver process. We need flow control in at least two places: from the sending transport layer to the sending process, and from the receiving transport layer to the sending transport layer. It is done with two **buffers**. When the buffer of the sending transport layer is full, it tells the application to stop; when the buffer of the receiving transport layer is full, it tells the sending transport layer to stop.

## 4.1.5 Error control

The network layer (IP) is **unreliable**, so the transport layer must be made reliable if the application needs it. Error control is responsible for:

1. detecting and discarding **corrupted** packets;
2. keeping track of **lost** and discarded packets and resending them;
3. recognizing **duplicate** packets and discarding them;
4. buffering **out-of-order** packets until the missing packets arrive.

**Sequence numbers** tell which packet is to be resent, which packet is a duplicate and which is out of order. With m bits the numbers are from 0 to 2^{m} − 1 (modulo 2^{m}). **Acknowledgements** are a positive signal. A lost packet is found with a **timer**.

**Combination: the sliding window.** A buffer at each side, numbered with the sequence numbers, serves for both flow control and error control. The set of packets that can be sent is a **window** that slides over the sequence numbers.

## 4.1.6 Congestion control

**Congestion** occurs if the **load** on the network (the number of packets sent to it) is greater than its **capacity**. It happens because routers and switches have **queues**: if packets arrive faster than they can be processed or sent, the queues overflow.

**Congestion control** refers to the mechanisms and techniques that keep the load below the capacity.

## 4.1.7 Connectionless and connection-oriented protocols

| Point | Connectionless | Connection-oriented |
|---|---|---|
| Packets | Independent of each other | Dependent, numbered |
| Phases | Only data transfer | Connection establishment, data transfer, teardown |
| Order | May arrive out of order | Delivered in order |
| Flow, error, congestion control | Cannot be implemented effectively | Possible |
| FSM | Only one state, established | Several states: closed, open-wait, established, close-wait |
| Example | UDP | TCP, SCTP |

# 4.2 Transport-Layer Protocols

| Protocol | Flow control | Error control | Send window | Receive window |
|---|---|---|---|---|
| **Simple** | No | No | - | - |
| **Stop-and-Wait** | Yes | Yes | 1 | 1 |
| **Go-Back-N** | Yes | Yes | up to 2^{m} − 1 | 1 |
| **Selective-Repeat** | Yes | Yes | up to 2^{m−1} | up to 2^{m−1} |

## 4.2.1 Simple and Stop-and-Wait protocol

- **Simple protocol:** a connectionless protocol with no flow or error control. The receiver can immediately handle every packet.
- **Stop-and-Wait:** connection-oriented. The sender sends one packet at a time and waits for an acknowledgement. To detect corrupted packets a **checksum** is added. Sequence numbers are 0 and 1 (modulo 2). The acknowledgement number announces the sequence number of the **next packet expected**.

**Efficiency.** Stop-and-Wait is very inefficient if the channel is **thick** (large bandwidth) and **long** (large round-trip delay). The product of the two is the **bandwidth-delay product**: the number of bits that the sender can transmit while it waits for an acknowledgement.

:::note Example 1 (utilization of the link)
A line has 2 Mbps, and 1 bit takes 30 ms for a round trip. The packets have 1500 bits. Find the utilization with Stop-and-Wait, and with a protocol that can send 24 packets before it waits.
Bandwidth-delay product = 2 × 10^{6} × 30 × 10^{−3} = 60 000 bits. Stop-and-Wait sends only 1500 bits in this time: 1500/60 000 = **2.5%**. With 24 packets: 36 000/60 000 = **60%**.
:::

**Pipelining:** a task is begun before the previous task has ended. Stop-and-Wait has no pipelining. The next two protocols have it, and so they improve the efficiency.

## 4.2.2 Go-Back-N protocol (GBN)

Several packets are sent before acknowledgements arrive, but the receiver can buffer **only one** packet. The sender keeps a copy of the sent packets until the acknowledgements arrive.

- **Sequence numbers** are modulo 2^{m}. The **acknowledgement number is cumulative**: ackNo = 7 means that all packets up to 6 have arrived and 7 is expected.

:::fig Send window of Go-Back-N (m = 4)
type: draw
size: 460 93
poly 33 55.1 55 55.1 55 72.1 33 72.1 thin fill=green
text 44 61.1 "14" center size=7
poly 55 55.1 77 55.1 77 72.1 55 72.1 thin fill=green
text 66 61.1 "15" center size=7
poly 77 55.1 99 55.1 99 72.1 77 72.1 thin fill=green
text 88 61.1 "0" center size=7
poly 99 55.1 121 55.1 121 72.1 99 72.1 thin fill=green
text 110 61.1 "1" center size=7
poly 121 55.1 143 55.1 143 72.1 121 72.1 thin fill=cream
text 132 61.1 "2" center size=7
poly 143 55.1 165 55.1 165 72.1 143 72.1 thin fill=cream
text 154 61.1 "3" center size=7
poly 165 55.1 187 55.1 187 72.1 165 72.1 thin fill=cream
text 176 61.1 "4" center size=7
poly 187 55.1 209 55.1 209 72.1 187 72.1 thin fill=blue
text 198 61.1 "5" center size=7
poly 209 55.1 231 55.1 231 72.1 209 72.1 thin fill=blue
text 220 61.1 "6" center size=7
poly 231 55.1 253 55.1 253 72.1 231 72.1 thin fill=blue
text 242 61.1 "7" center size=7
poly 253 55.1 275 55.1 275 72.1 253 72.1 thin fill=blue
text 264 61.1 "8" center size=7
poly 275 55.1 297 55.1 297 72.1 275 72.1 thin fill=white
text 286 61.1 "9" center size=7
poly 297 55.1 319 55.1 319 72.1 297 72.1 thin fill=white
text 308 61.1 "10" center size=7
poly 319 55.1 341 55.1 341 72.1 319 72.1 thin fill=white
text 330 61.1 "11" center size=7
poly 341 55.1 363 55.1 363 72.1 341 72.1 thin fill=white
text 352 61.1 "12" center size=7
poly 363 55.1 385 55.1 385 72.1 363 72.1 thin fill=white
text 374 61.1 "13" center size=7
poly 385 55.1 407 55.1 407 72.1 385 72.1 thin fill=white
text 396 61.1 "14" center size=7
poly 407 55.1 429 55.1 429 72.1 407 72.1 thin fill=white
text 418 61.1 "15" center size=7
poly 121 51.6 275 51.6 275 75.6 121 75.6 red
text 77 81 "acknowledged" center size=6.6
text 154 81 "sent, no ACK yet" center size=6.6
text 231 81 "can be sent" center size=6.6
text 352 81 "cannot be sent yet" center size=6.6
arrow 132 39.6 132 50.6 navy
text 132 28 "S_{f} = 2" center bold size=6.8
arrow 198 39.6 198 50.6 navy
text 198 28 "S_{n} = 5" center bold size=6.8
text 352 35 "red box: send window, size 7" center size=6.8
text 230 7 "The receive window has only one slot: R_{n}" center size=6.8
:::

- **Send window:** an imaginary box that covers the numbers of the packets that can be in transit or can be sent. Maximum size **2^{m} − 1**. It is defined by three variables: **S_{f}** (first outstanding packet), **S_{n}** (next packet to send) and **S_{size}**. It can slide one or more slots when an error-free ACK with ackNo between S_{f} and S_{n} arrives.
- **Receive window:** size **1**. Only a packet with the number R_{n} is accepted; all others are discarded and must be resent.
- **Timers:** only **one timer**, for the first outstanding packet, because it always expires first. When it expires, **all outstanding packets are resent**: the sender goes back N packets.
- **Why less than 2^{m}?** With m = 2 and a window of 4, suppose that the packets 0 to 3 arrive but all ACKs are lost. The sender resends the old packet 0. The receiver expects the **new** packet 0 of the next cycle and accepts the duplicate: an **error**. With a window of 3 it expects 3 and discards the duplicate.

## 4.2.3 Selective-Repeat protocol (SR)

GBN is inefficient if the network loses many packets, because all the outstanding packets are sent again. In **Selective-Repeat** only the packets that are **actually lost** are resent.

:::fig Windows of Selective-Repeat (m = 4)
type: draw
size: 460 139
text 10 127 "(a) send window" left bold size=7
poly 33 97.1 55 97.1 55 114.1 33 114.1 thin fill=green
text 44 103.1 "14" center size=7
poly 55 97.1 77 97.1 77 114.1 55 114.1 thin fill=green
text 66 103.1 "15" center size=7
poly 77 97.1 99 97.1 99 114.1 77 114.1 thin fill=green
text 88 103.1 "0" center size=7
poly 99 97.1 121 97.1 121 114.1 99 114.1 thin fill=green
text 110 103.1 "1" center size=7
poly 121 97.1 143 97.1 143 114.1 121 114.1 thin fill=cream
text 132 103.1 "2" center size=7
poly 143 97.1 165 97.1 165 114.1 143 114.1 thin fill=green
text 154 103.1 "3" center size=7
poly 165 97.1 187 97.1 187 114.1 165 114.1 thin fill=cream
text 176 103.1 "4" center size=7
poly 187 97.1 209 97.1 209 114.1 187 114.1 thin fill=blue
text 198 103.1 "5" center size=7
poly 209 97.1 231 97.1 231 114.1 209 114.1 thin fill=blue
text 220 103.1 "6" center size=7
poly 231 97.1 253 97.1 253 114.1 231 114.1 thin fill=blue
text 242 103.1 "7" center size=7
poly 253 97.1 275 97.1 275 114.1 253 114.1 thin fill=blue
text 264 103.1 "8" center size=7
poly 275 97.1 297 97.1 297 114.1 275 114.1 thin fill=blue
text 286 103.1 "9" center size=7
poly 297 97.1 319 97.1 319 114.1 297 114.1 thin fill=white
text 308 103.1 "10" center size=7
poly 319 97.1 341 97.1 341 114.1 319 114.1 thin fill=white
text 330 103.1 "11" center size=7
poly 341 97.1 363 97.1 363 114.1 341 114.1 thin fill=white
text 352 103.1 "12" center size=7
poly 363 97.1 385 97.1 385 114.1 363 114.1 thin fill=white
text 374 103.1 "13" center size=7
poly 385 97.1 407 97.1 407 114.1 385 114.1 thin fill=white
text 396 103.1 "14" center size=7
poly 407 97.1 429 97.1 429 114.1 407 114.1 thin fill=white
text 418 103.1 "15" center size=7
poly 121 93.6 297 93.6 297 117.6 121 117.6 red
text 10 75 "(b) receive window" left bold size=7
poly 33 45.1 55 45.1 55 62.1 33 62.1 thin fill=green
text 44 51.1 "14" center size=7
poly 55 45.1 77 45.1 77 62.1 55 62.1 thin fill=green
text 66 51.1 "15" center size=7
poly 77 45.1 99 45.1 99 62.1 77 62.1 thin fill=green
text 88 51.1 "0" center size=7
poly 99 45.1 121 45.1 121 62.1 99 62.1 thin fill=green
text 110 51.1 "1" center size=7
poly 121 45.1 143 45.1 143 62.1 121 62.1 thin fill=white
text 132 51.1 "2" center size=7
poly 143 45.1 165 45.1 165 62.1 143 62.1 thin fill=green
text 154 51.1 "3" center size=7
poly 165 45.1 187 45.1 187 62.1 165 62.1 thin fill=white
text 176 51.1 "4" center size=7
poly 187 45.1 209 45.1 209 62.1 187 62.1 thin fill=white
text 198 51.1 "5" center size=7
poly 209 45.1 231 45.1 231 62.1 209 62.1 thin fill=white
text 220 51.1 "6" center size=7
poly 231 45.1 253 45.1 253 62.1 231 62.1 thin fill=white
text 242 51.1 "7" center size=7
poly 253 45.1 275 45.1 275 62.1 253 62.1 thin fill=white
text 264 51.1 "8" center size=7
poly 275 45.1 297 45.1 297 62.1 275 62.1 thin fill=white
text 286 51.1 "9" center size=7
poly 297 45.1 319 45.1 319 62.1 297 62.1 thin fill=grey
text 308 51.1 "10" center size=7
poly 319 45.1 341 45.1 341 62.1 319 62.1 thin fill=grey
text 330 51.1 "11" center size=7
poly 341 45.1 363 45.1 363 62.1 341 62.1 thin fill=grey
text 352 51.1 "12" center size=7
poly 363 45.1 385 45.1 385 62.1 363 62.1 thin fill=grey
text 374 51.1 "13" center size=7
poly 385 45.1 407 45.1 407 62.1 385 62.1 thin fill=grey
text 396 51.1 "14" center size=7
poly 407 45.1 429 45.1 429 62.1 407 62.1 thin fill=grey
text 418 51.1 "15" center size=7
poly 121 41.6 297 41.6 297 65.6 121 65.6 red
text 154 83 "3: already acknowledged" center size=6.4
text 154 29 "3: arrived out of order, buffered" center size=6.4
text 374 83 "size 8" center size=6.8
text 374 29 "size 8" center size=6.8
text 230 7 "The windows slide only when packet 2 is acknowledged (a) or has arrived (b)" center size=6.6
:::

- Both windows have the same size, at most **2^{m−1}**. For m = 4 it is 8.
- The **receive window** allows packets to arrive out of order; they are kept until there is a set of consecutive packets that can be delivered to the application layer.
- **Timers:** in theory one timer for each outstanding packet.
- **Acknowledgements:** ackNo gives the number of the **one** packet that was received without an error. It is **not cumulative**.
- **Why at most 2^{m−1}?** With m = 2 and a window of 3, if all ACKs for 0, 1 and 2 are lost, the old packet 0 is accepted as a new one of the next cycle. With a window of 2 it is discarded.

:::note Example 2 (GBN and SR)
The sender sends the packets 0, 1, 2 and 3 with a window of 4 and m = 3. Packet 1 is lost. What happens in each protocol?
**GBN:** packet 0 is accepted, ACK 1. The packets 2 and 3 are **discarded** (the receiver expects 1); each time ACK 1 is sent. After the timeout **1, 2 and 3** are resent: 7 packets in all.
**SR:** packet 0 is accepted, ACK 0. The packets 2 and 3 are **buffered**, with ACK 2 and ACK 3. After the timeout of packet 1 only **packet 1** is resent. Then 1, 2, 3 are delivered together: 5 packets in all.
:::

| Point | Go-Back-N | Selective-Repeat |
|---|---|---|
| Resent after a loss | All outstanding packets | Only the lost packet |
| Receive window | 1 | 2^{m−1} |
| Out-of-order packets | Discarded | Buffered |
| Acknowledgement | Cumulative: next packet expected | Individual: packet received |
| Timers | One | One for each packet |
| Complexity | Simple | More complex |

**Bidirectional protocols: piggybacking.** In reality data flow in both directions. A packet that carries data from A to B also carries the control information about the packets that arrived from B.

# 4.3 User Datagram Protocol (UDP)

Internet transport protocols and their use: **UDP** (unreliable, connectionless; simple and efficient), **TCP** (reliable, connection-oriented) and **SCTP** (combines features of both).

| Port | Protocol | UDP | TCP | Use |
|---|---|---|---|---|
| 7 | Echo | Yes | Yes | Sends a received datagram back |
| 13 | Daytime | Yes | Yes | Returns the date and the time |
| 20, 21 | FTP | | Yes | File transfer (data, control) |
| 23 | TELNET | | Yes | Terminal network |
| 25 | SMTP | | Yes | Electronic mail |
| 53 | DNS | Yes | Yes | Domain names |
| 67, 68 | DHCP | Yes | | Host configuration |
| 69 | TFTP | Yes | | Trivial file transfer |
| 80 | HTTP | | Yes | World Wide Web |
| 161, 162 | SNMP | Yes | | Network management |
| 520 | RIP | Yes | | Routing |

**UDP** adds nothing to the services of IP except for process-to-process communication. It is a very simple protocol with a minimum of overhead: good for a small message when reliability does not matter.

## 4.3.1 User datagram

UDP packets are called **user datagrams**. They have a fixed header of **8 bytes**, made of four fields of 2 bytes each.

:::fig The user datagram (32 bits per row)
type: draw
size: 460 71.9
text 55.7 59.9 "0" center size=6
text 146.9 59.9 "8" center size=6
text 238.1 59.9 "16" center size=6
text 329.3 59.9 "24" center size=6
text 409.1 59.9 "31" center size=6
poly 50 41 232.4 41 232.4 58 50 58 thin fill=blue
text 141.2 47.2 "Source port" center size=6.4
poly 232.4 41 414.8 41 414.8 58 232.4 58 thin fill=blue
text 323.6 47.2 "Destination port" center size=6.4
poly 50 24 232.4 24 232.4 41 50 41 thin fill=cream
text 141.2 30.2 "Length (header + data)" center size=6.4
poly 232.4 24 414.8 24 414.8 41 232.4 41 thin fill=pink
text 323.6 30.2 "Checksum" center size=6.4
poly 50 7 414.8 7 414.8 24 50 24 thin fill=white
text 232.4 13.2 "Application data (message)" center size=6.4
:::

- **Source and destination port number.** **Total length:** header and data, from 0 to 65 535 bytes, but it must be less because of the IP header. **Checksum:** see below.

:::note Example 3 (UDP header)
A UDP header in hexadecimal is C3A2 0045 0030 5B1E. Find the ports, the length of the data and the direction.
Source port C3A2 = **50 082**; destination port 0045 = **69**. Total length 0030 = 48 bytes, so the data have 48 − 8 = **40 bytes**. The destination port is a well-known port, so the packet goes **from the client to the server**. The server process is **TFTP**.
:::

## 4.3.2 UDP services

| Service | In UDP |
|---|---|
| **Process-to-process communication** | With socket addresses |
| **Connectionless service** | Each user datagram is independent and can travel on a different path. They are not numbered. A process must send a message that fits into one datagram |
| **Flow control** | None; the receiver may overflow |
| **Error control** | None, except for the **checksum**. The sender does not know whether a message was lost |
| **Checksum** | Covers a **pseudoheader**, the UDP header and the data |
| **Congestion control** | None; UDP packets are small and sporadic |
| **Encapsulation, queuing, multiplexing** | Queues are associated with the ports |

:::fig Pseudoheader for the checksum of UDP
type: draw
size: 460 117
poly 120 95 388.8 95 388.8 111 120 111 thin fill=blue
text 254.4 100.6 "source IP address" center size=6.8
poly 120 79 388.8 79 388.8 95 120 95 thin fill=blue
text 254.4 84.6 "destination IP address" center size=6.8
poly 120 63 187.2 63 187.2 79 120 79 thin fill=grey
text 153.6 68.6 "all 0s" center size=6.8
poly 187.2 63 254.4 63 254.4 79 187.2 79 thin fill=blue
text 220.8 68.6 "protocol (17)" center size=6.8
poly 254.4 63 388.8 63 388.8 79 254.4 79 thin fill=blue
text 321.6 68.6 "UDP total length" center size=6.8
poly 120 43 254.4 43 254.4 59 120 59 thin fill=cream
text 187.2 48.6 "source port" center size=6.8
poly 254.4 43 388.8 43 388.8 59 254.4 59 thin fill=cream
text 321.6 48.6 "destination port" center size=6.8
poly 120 27 254.4 27 254.4 43 120 43 thin fill=cream
text 187.2 32.6 "UDP total length" center size=6.8
poly 254.4 27 388.8 27 388.8 43 254.4 43 thin fill=cream
text 321.6 32.6 "checksum" center size=6.8
poly 120 7 388.8 7 388.8 23 120 23 thin fill=green
text 254.4 12.6 "data (padding, if the number of bytes is odd)" center size=6.8
text 112 82.4 "pseudoheader" right bold size=7
text 112 38.4 "header" right bold size=7
text 112 9.9 "data" right bold size=7
:::

The **pseudoheader** is a part of the header of the IP packet, filled with zeros in some fields. It ensures that a datagram is not delivered to the wrong host. The **protocol** field (17 for UDP) makes sure that the packet belongs to UDP. The checksum is **optional**: if the sender does not calculate it, the field is filled with 0s; if the calculated sum is all 0s, it is changed to all 1s.

:::note Example 4 (UDP checksum)
Find the checksum of the three words 4D2A, C35B and 9E11 (hexadecimal).
```
  4D2A   0100 1101 0010 1010
+ C35B   1100 0011 0101 1011
= 11085, add the carry:  1086
+ 9E11   1001 1110 0001 0001
= AE97   1010 1110 1001 0111
```
The checksum is the inverted sum: 0101 0001 0110 1000 = **5168**. Check: AE97 + 5168 = FFFF, so no error.
:::

## 4.3.3 Applications of UDP

UDP is suitable for:

- a process that needs **simple request-response communication** with little concern for flow and error control (**DNS**);
- a process with **internal** flow and error control (**TFTP**);
- **multicasting**; TCP has no multicasting;
- **management processes** such as **SNMP**;
- **route updating** protocols such as **RIP**;
- interactive **real-time** applications that cannot tolerate uneven delay (Internet phone, Skype).

### Program 5: Datagram socket

**Question.** Write a program on a datagram socket for client and server to display the messages on the client side, typed at the server side.

```
// file: UdpServer.java
import java.net.*;
class UdpServer {                                          // sends what is typed here
    static void serve(String[] typed) throws Exception {
        try (DatagramSocket s = new DatagramSocket()) {
            for (String line : typed) {
                byte[] b = line.getBytes();
                s.send(new DatagramPacket(b, b.length,
                                          InetAddress.getLoopbackAddress(), 9877));
            }
        }
    }
}
// file: UdpClient.java
import java.net.*;
class UdpClient {                                          // displays the messages
    static void show(DatagramSocket s) throws Exception {
        byte[] buf = new byte[1024];
        while (true) {
            DatagramPacket p = new DatagramPacket(buf, buf.length);
            s.receive(p);
            String msg = new String(p.getData(), 0, p.getLength());
            System.out.println("Client displays: " + msg);
            if (msg.equals("exit")) return;
        }
    }
}
// file: UdpChat.java
import java.net.*;
class UdpChat {                                            // starts both on one computer
    public static void main(String[] a) throws Exception {
        DatagramSocket s = new DatagramSocket(9877);       // the port of the client
        Thread server = new Thread(() -> {
            try {
                UdpServer.serve(new String[]{
                        "Hello from the server", "Exam at 9:30", "exit"});
            } catch (Exception e) { e.printStackTrace(); }
        });
        server.start();
        UdpClient.show(s);
        s.close();
    }
}
```

**Output:**

```
Client displays: Hello from the server
Client displays: Exam at 9:30
Client displays: exit
```

On two computers, put each class in its own program with a `main` method, read the lines with a `Scanner` and use the address of the other computer.

# 4.4 Transmission Control Protocol (TCP)

**TCP** is a **connection-oriented, reliable** protocol. It explicitly defines connection establishment, data transfer and connection teardown, and uses a combination of GBN and SR.

## 4.4.1 TCP services

1. **Process-to-process communication** with port numbers.
2. **Stream delivery service:** the sending process delivers the data as a **stream of bytes**, and the receiving process obtains them as a stream, as if the two were connected by an imaginary tube. UDP, in contrast, has message boundaries.
   Because the two processes may not write and read at the same rate, TCP needs a **sending buffer** and a **receiving buffer** (circular arrays of bytes). TCP groups a number of bytes into a packet, a **segment**.
3. **Full-duplex communication:** data can flow in both directions at the same time; each endpoint has its own two buffers.
4. **Multiplexing and demultiplexing**, for each pair of processes with a connection.
5. **Connection-oriented service:** the connection is virtual, not physical.
6. **Reliable service:** an acknowledgement mechanism checks the safe arrival of the data.

:::fig Stream delivery with a sending and a receiving buffer
type: draw
size: 460 121.6
poly 16 95.6 108 95.6 108 115.6 16 115.6 thin fill=blue
text 62 103.1 "Sending process" center bold size=7
poly 352 95.6 444 95.6 444 115.6 352 115.6 thin fill=blue
text 398 103.1 "Receiving process" center bold size=7
poly 77 47.6 89 47.6 85.4 61.1 75 55.1 thin fill=cream
poly 75 55.1 85.4 61.1 75.5 71 69.5 60.6 thin fill=cream
poly 69.5 60.6 75.5 71 62 74.6 62 62.6 thin fill=cream
poly 62 62.6 62 74.6 48.5 71 54.5 60.6 thin fill=cream
poly 54.5 60.6 48.5 71 38.6 61.1 49 55.1 thin fill=blue
poly 49 55.1 38.6 61.1 35 47.6 47 47.6 thin fill=blue
poly 47 47.6 35 47.6 38.6 34.1 49 40.1 thin fill=blue
poly 49 40.1 38.6 34.1 48.5 24.2 54.5 34.6 thin fill=white
poly 54.5 34.6 48.5 24.2 62 20.6 62 32.6 thin fill=white
poly 62 32.6 62 20.6 75.5 24.2 69.5 34.6 thin fill=white
poly 69.5 34.6 75.5 24.2 85.4 34.1 75 40.1 thin fill=white
poly 75 40.1 85.4 34.1 89 47.6 77 47.6 thin fill=white
poly 413 47.6 425 47.6 421.4 61.1 411 55.1 thin fill=green
poly 411 55.1 421.4 61.1 411.5 71 405.5 60.6 thin fill=green
poly 405.5 60.6 411.5 71 398 74.6 398 62.6 thin fill=green
poly 398 62.6 398 74.6 384.5 71 390.5 60.6 thin fill=green
poly 390.5 60.6 384.5 71 374.6 61.1 385 55.1 thin fill=white
poly 385 55.1 374.6 61.1 371 47.6 383 47.6 thin fill=white
poly 383 47.6 371 47.6 374.6 34.1 385 40.1 thin fill=white
poly 385 40.1 374.6 34.1 384.5 24.2 390.5 34.6 thin fill=white
poly 390.5 34.6 384.5 24.2 398 20.6 398 32.6 thin fill=white
poly 398 32.6 398 20.6 411.5 24.2 405.5 34.6 thin fill=white
poly 405.5 34.6 411.5 24.2 421.4 34.1 411 40.1 thin fill=white
poly 411 40.1 421.4 34.1 425 47.6 413 47.6 thin fill=white
arrow 62 94.6 62 76.6 navy
arrow 398 76.6 398 94.6 navy
text 70 81 "writes bytes" left size=6.4
text 390 81 "reads bytes" right size=6.4
arrow 92 47.6 366 47.6 navy
poly 139 38.6 201 38.6 201 56.6 139 56.6 thin fill=cream
text 170 45.2 "segment N" center size=6.8
poly 242 38.6 298 38.6 298 56.6 242 56.6 thin fill=cream
text 270 45.2 "segment 1" center size=6.8
text 62 7 "sending buffer" center size=6.8
text 398 7 "receiving buffer" center size=6.8
text 230 65 "stream of bytes in segments" center size=6.8
:::

## 4.4.2 TCP features

**Numbering system.** There is no field for a segment number. There are two fields: the sequence number and the acknowledgement number, and both refer to a **byte number**.

- **Byte number:** TCP numbers all the data bytes of a connection in each direction. The numbering starts with an arbitrary number between 0 and 2^{32} − 1.
- **Sequence number:** the first one is the **initial sequence number (ISN)**, a random number. The sequence number of any other segment is that of the previous one plus the number of bytes that it carried. So it is the number of the **first data byte** in the segment.
- **Acknowledgement number:** the number of the **next byte** that the party expects to receive. It is **cumulative**.

:::note Example 6 (sequence numbers)
A file of 6000 bytes is sent over TCP. The first byte has the number 20 001. The data are sent in four segments: three with 1000 bytes and the last with 3000 bytes. Find the sequence numbers, and the acknowledgement number after the last segment.
Segment 1: **20 001** (bytes 20 001 to 21 000). Segment 2: **21 001**. Segment 3: **22 001**. Segment 4: **23 001** (bytes 23 001 to 26 000). Acknowledgement number: **26 001**.
:::

## 4.4.3 Segment

A packet in TCP is called a **segment**. The header has **20 to 60 bytes** (20 bytes if there are no options).

:::fig The TCP segment (32 bits per row)
type: draw
size: 460 139.9
text 55.7 127.9 "0" center size=6
text 146.9 127.9 "8" center size=6
text 238.1 127.9 "16" center size=6
text 329.3 127.9 "24" center size=6
text 409.1 127.9 "31" center size=6
poly 50 109 232.4 109 232.4 126 50 126 thin fill=blue
text 141.2 115.2 "Source port" center size=6.4
poly 232.4 109 414.8 109 414.8 126 232.4 126 thin fill=blue
text 323.6 115.2 "Destination port" center size=6.4
poly 50 92 414.8 92 414.8 109 50 109 thin fill=green
text 232.4 98.2 "Sequence number" center size=6.4
poly 50 75 414.8 75 414.8 92 50 92 thin fill=green
text 232.4 81.2 "Acknowledgement number" center size=6.4
poly 50 58 95.6 58 95.6 75 50 75 thin fill=cream
text 72.8 64.2 "Header len." center size=6.4
poly 95.6 58 141.2 58 141.2 75 95.6 75 thin fill=white
poly 141.2 58 152.6 58 152.6 75 141.2 75 thin fill=pink
text 146.9 64.8 "CWR" center size=4.6
poly 152.6 58 164 58 164 75 152.6 75 thin fill=pink
text 158.3 64.8 "ECE" center size=4.6
poly 164 58 175.4 58 175.4 75 164 75 thin fill=pink
text 169.7 64.8 "URG" center size=4.6
poly 175.4 58 186.8 58 186.8 75 175.4 75 thin fill=pink
text 181.1 64.8 "ACK" center size=4.6
poly 186.8 58 198.2 58 198.2 75 186.8 75 thin fill=pink
text 192.5 64.8 "PSH" center size=4.6
poly 198.2 58 209.6 58 209.6 75 198.2 75 thin fill=pink
text 203.9 64.8 "RST" center size=4.6
poly 209.6 58 221 58 221 75 209.6 75 thin fill=pink
text 215.3 64.8 "SYN" center size=4.6
poly 221 58 232.4 58 232.4 75 221 75 thin fill=pink
text 226.7 64.8 "FIN" center size=4.6
poly 232.4 58 414.8 58 414.8 75 232.4 75 thin fill=cream
text 323.6 64.2 "Receive window" center size=6.4
poly 50 41 232.4 41 232.4 58 50 58 thin fill=pink
text 141.2 47.2 "Checksum" center size=6.4
poly 232.4 41 414.8 41 414.8 58 232.4 58 thin fill=white
text 323.6 47.2 "Urgent pointer" center size=6.4
poly 50 24 414.8 24 414.8 41 50 41 thin fill=white
text 232.4 30.2 "Options (variable length)" center size=6.4
poly 50 7 414.8 7 414.8 24 50 24 thin fill=white
text 232.4 13.2 "Data (optional)" center size=6.4
:::

| Field | Meaning |
|---|---|
| **Ports** | Identify the two processes |
| **Sequence number** | Number of the **first byte** of the data in this segment |
| **Acknowledgement number** | Number of the **next byte expected** |
| **Header length** | In 32-bit words (usually 5 = 20 bytes) |
| **CWR, ECE** | Explicit congestion notification |
| **URG** | The urgent pointer is used |
| **ACK** | The acknowledgement number is valid |
| **PSH** | Pass the data to the application at once |
| **RST** | Reset the connection |
| **SYN, FIN** | Open and close a connection |
| **Receive window** | Number of bytes the receiver can accept |
| **Checksum** | As in UDP |
| **Options** | MSS, window scale, timestamps, selective ack |

:::fig Sequence and acknowledgement numbers count bytes
type: draw
size: 460 127
poly 85 101 155 101 155 121 85 121 thin fill=blue
text 120 108.4 "host A" center bold size=7.2
line 120 101 120 7 thin
poly 305 101 375 101 375 121 305 121 thin fill=green
text 340 108.4 "host B" center bold size=7.2
line 340 101 340 7 thin
arrow 120 91 340 83 navy
text 230 90.4 "Seq = 1000, Ack = 5000, 5 bytes of data" center size=6.8
arrow 340 65 120 57 red
text 230 64.4 "Seq = 5000, Ack = 1005, 8 bytes of data" center size=6.8
arrow 120 39 340 31 navy
text 230 38.4 "Seq = 1005, Ack = 5008" center size=6.8
text 108 86.4 "sends "hello"" right italic size=6.4
text 352 58.4 "answers with 8 bytes" left italic size=6.4
:::

A pseudoheader with the protocol number **6** is used for the checksum. In TCP the checksum is **mandatory**.

## 4.4.4 A TCP connection

The segments of TCP are carried by IP, which is connectionless. TCP works at a higher level: if a segment is lost or corrupted, it is resent, and IP does not know it. There are three phases.

:::fig Connection establishment and termination with three-way handshaking
type: draw
size: 460 164.4
text 110 152.4 "(a) establishment" center bold size=7.2
text 50 139.4 "Client" center bold size=6.8
text 170 139.4 "Server" center bold size=6.8
line 50 137 50 7 thin
line 170 137 170 7 thin
arrow 50 127 170 115 navy
text 110 126.9 "SYN, seq 4200" center size=6.2
arrow 170 89 50 77 red
text 110 88.9 "ack 4201" center size=6.2
text 110 96.9 "SYN + ACK, seq 9100" center size=6.2
arrow 50 51 170 39 navy
text 110 50.9 "ACK, seq 4201, ack 9101" center size=6.2
text 350 152.4 "(b) termination" center bold size=7.2
text 290 139.4 "Client" center bold size=6.8
text 410 139.4 "Server" center bold size=6.8
line 290 137 290 7 thin
line 410 137 410 7 thin
arrow 290 127 410 115 navy
text 350 126.9 "FIN, seq x, ack y" center size=6.2
arrow 410 89 290 77 red
text 350 88.9 "ack x + 1" center size=6.2
text 350 96.9 "FIN + ACK, seq y" center size=6.2
arrow 290 51 410 39 navy
text 350 50.9 "ACK, seq x + 1, ack y + 1" center size=6.2
:::

**1. Connection establishment: three-way handshaking.** The server program first makes a **passive open**: it is ready to accept a connection. The client program makes an **active open**.

1. The client sends a **SYN** segment for the synchronization of the sequence numbers. It carries no data, but it **consumes one sequence number**.
2. The server sends a **SYN + ACK** segment. It also consumes one sequence number.
3. The client sends an **ACK** segment. It consumes no sequence number if it carries no data.

- **Simultaneous open:** both processes issue an active open; one single connection is established.
- **SYN flooding attack:** many SYN segments with false addresses are sent; the server allocates resources and may crash. This is a **denial-of-service** attack. A solution is to postpone the allocation until the connection is set up, with a **cookie**.

**2. Data transfer.** Bidirectional; the acknowledgement is piggybacked. **Pushing data:** with the PSH flag the sending TCP does not wait until the window is filled, and the receiving TCP delivers the data at once. **Urgent data:** with the URG flag; the urgent pointer defines the end of the urgent bytes.

**3. Connection termination.** Three-way handshaking: **FIN**, **FIN + ACK**, **ACK**. The FIN segment consumes one sequence number, if it carries no data.

**Half-close:** one side stops sending, but can still receive. Example: sorting. The client sends all the data and closes its direction; the server needs all data before it can sort, and then sends the result.

**Connection reset:** with the RST flag a side can deny a connection request, abort a connection or terminate an idle connection.

:::fig The normal sequence of TCP states
type: draw
size: 460 161
poly 38 136.6 114 136.6 114 154.6 38 154.6 thin fill=white
text 76 143.3 "CLOSED" center bold size=6.4
poly 38 100.6 114 100.6 114 118.6 38 118.6 thin fill=blue
text 76 107.3 "SYN_SENT" center bold size=6.4
poly 38 64.6 114 64.6 114 82.6 38 82.6 thin fill=green
text 76 71.3 "ESTABLISHED" center bold size=6.4
poly 38 28.6 114 28.6 114 46.6 38 46.6 thin fill=cream
text 76 35.3 "FIN_WAIT_1" center bold size=6.4
poly 168 28.6 244 28.6 244 46.6 168 46.6 thin fill=cream
text 206 35.3 "FIN_WAIT_2" center bold size=6.4
poly 168 82.6 244 82.6 244 100.6 168 100.6 thin fill=cream
text 206 89.3 "TIME_WAIT" center bold size=6.4
arrow 76 136.6 76 118.6 navy
text 81 125 "send SYN" left size=6.2
arrow 76 100.6 76 82.6 navy
text 81 93 "receive SYN + ACK," left size=6.2
text 81 85 "send ACK" left size=6.2
arrow 76 64.6 76 46.6 navy
text 81 53 "send FIN" left size=6.2
arrow 114 37.6 168 37.6 navy
text 141 26 "receive ACK" center size=6.2
arrow 206 46.6 206 82.6 navy
text 201 62 "receive FIN, send ACK" right size=6.2
pline 206 100.6 206 145.6 navy
arrow 206 145.6 114 145.6 navy
text 160 149 "timeout" center size=6.2
poly 292 136.6 368 136.6 368 154.6 292 154.6 thin fill=white
text 330 143.3 "CLOSED" center bold size=6.4
poly 292 100.6 368 100.6 368 118.6 292 118.6 thin fill=blue
text 330 107.3 "LISTEN" center bold size=6.4
poly 292 64.6 368 64.6 368 82.6 292 82.6 thin fill=blue
text 330 71.3 "SYN_RCVD" center bold size=6.4
poly 292 28.6 368 28.6 368 46.6 292 46.6 thin fill=green
text 330 35.3 "ESTABLISHED" center bold size=6.4
poly 382 28.6 458 28.6 458 46.6 382 46.6 thin fill=cream
text 420 35.3 "CLOSE_WAIT" center bold size=6.4
poly 382 82.6 458 82.6 458 100.6 382 100.6 thin fill=cream
text 420 89.3 "LAST_ACK" center bold size=6.4
arrow 330 136.6 330 118.6 navy
text 325 125 "listen" right size=6.2
arrow 330 100.6 330 82.6 navy
text 325 93 "receive SYN," right size=6.2
text 325 85 "send SYN + ACK" right size=6.2
arrow 330 64.6 330 46.6 navy
text 325 53 "receive ACK" right size=6.2
arrow 368 37.6 382 37.6 navy
text 376 19 "receive FIN, send ACK" center size=6.2
arrow 420 46.6 420 82.6 navy
text 415 62 "send FIN" right size=6.2
pline 420 100.6 420 145.6 navy
arrow 420 145.6 368 145.6 navy
text 396 149 "receive ACK" center size=6.2
text 140 7 "(a) client" center bold size=7.2
text 376 7 "(b) server" center bold size=7.2
:::

| State | Meaning |
|---|---|
| **CLOSED** | No connection |
| **LISTEN** | Passive open received; waiting for a SYN |
| **SYN-SENT, SYN-RCVD** | SYN sent, waiting for ACK; SYN + ACK sent, waiting for ACK |
| **ESTABLISHED** | Connection established; data transfer |
| **FIN-WAIT-1, FIN-WAIT-2** | First FIN sent; the ACK of the first FIN received |
| **CLOSE-WAIT, LAST-ACK** | First FIN received, waiting for the application to close; second FIN sent |
| **TIME-WAIT** | Second FIN received; waits for 2 MSL (maximum segment lifetime) |
| **CLOSING** | Both sides decided to close at the same time |

## 4.4.5 Windows and flow control in TCP

TCP uses two windows for each direction: a **send window** and a **receive window**. In contrast to SR the window counts **bytes**, and TCP has only **one timer**.

The receiver has a buffer of the size RcvBuffer. It writes the free space into the field **receive window** of each segment:

**rwnd = RcvBuffer − (LastByteRcvd − LastByteRead)**

The sender makes sure that LastByteSent − LastByteAcked ≤ rwnd.

:::fig Flow control: the receiver advertises its free buffer space
type: draw
size: 460 95
line 110 67.6 380 67.6 navy
line 110 31.6 380 31.6 navy
line 110 31.6 110 67.6 navy
line 380 31.6 380 67.6 navy
poly 110.5 32.3 209.5 32.3 209.5 66.9 110.5 66.9 thin fill=white
text 160 47.2 "free space" center size=6.8
poly 209 32.3 379 32.3 379 66.9 209 66.9 thin fill=blue
text 294 47.2 "data in the buffer, not yet read" center size=6.8
arrow 60 49.6 109 49.6 navy
text 58 57 "segments" left size=6.6
text 58 35 "from IP" left size=6.6
arrow 381 49.6 420 49.6 navy
text 385 57 "to the application" left size=6.6
arrow 110 79.6 209 79.6 thin
arrow 209 79.6 110 79.6 thin
text 160 83 "receive window (rwnd)" center bold size=6.6
arrow 110 19.6 380 19.6 thin
arrow 380 19.6 110 19.6 thin
text 245 7 "receive buffer" center bold size=6.6
:::

If rwnd = 0, the sender stops. It continues to send segments with **one byte** of data (window probes, **persistence timer**), so that it learns when there is space again. UDP has no flow control: if the buffer is full, segments are lost.

:::note Example 7 (window and throughput)
Without the window scale option the receive window is at most 65 535 bytes. What is the largest throughput with an RTT of 50 ms?
One window per RTT: 65 535 × 8/0.05 = **10.5 Mbps**, however fast the line is. So fast networks need the window scale option.
:::

- **Opening a window:** the right wall moves to the right; more new bytes can be sent. **Closing:** the left wall moves to the right; bytes have been acknowledged. **Shrinking:** the right wall moves to the left; it is strongly discouraged. The receiver must keep: new ackNo + new rwnd ≥ last ackNo + last rwnd.
- **Window shutdown:** the receiver can shut down the window by sending rwnd = 0. The sender can always send a segment with one byte (probing), to prevent a deadlock.

**Silly window syndrome.** If the sending application creates data slowly, or the receiving application consumes data slowly, or both, segments with very few bytes are sent. A segment of 1 byte of data has 40 bytes of headers.

| Created by | Solution |
|---|---|
| **Sender** | **Nagle's algorithm:** send the first piece of data at once, even if it is only 1 byte. Then collect the data until an ACK arrives or until there is enough for a segment of the maximum size |
| **Receiver** | **Clark's solution:** send an ACK at once, but announce a window of zero until there is space for a segment of the maximum size or until half of the buffer is empty |
| **Receiver** | **Delayed acknowledgement:** do not acknowledge at once, but not later than 500 ms. It also reduces the traffic |

## 4.4.6 Error control in TCP

TCP delivers the entire stream in order, without errors, and without any part lost or duplicated. It uses three tools: **checksum**, **acknowledgement** and **time-out**.

**Acknowledgement types:** **cumulative acknowledgement (ACK)**: the next byte expected, in the 32-bit field. **Selective acknowledgement (SACK)**: additional information about blocks that are out of order or duplicated, in an option.

**Rules for generating acknowledgements:** (1) piggyback the ACK on data; (2) if there are no data to send and a segment arrives in order, delay the ACK (up to 500 ms); (3) there should not be more than two unacknowledged segments in order; (4) a segment out of order arrives: send an ACK at once (this leads to fast retransmission); (5) a missing segment arrives: ACK at once; (6) a duplicate segment arrives: discard it and ACK at once.

**Retransmission** is the heart of the error control:

- **After RTO:** the sending TCP has one **retransmission time-out (RTO)** for each connection. If it expires, the segment with the smallest sequence number is resent. RTO is based on the round-trip time.
- **After three duplicate ACKs: fast retransmission.** The missing segment is resent without waiting for the time-out.

**Out-of-order segments** are not discarded today. They are stored temporarily and flagged until the missing segment arrives. But TCP never delivers data out of order to the process.

:::fig Fast retransmission after three duplicate acknowledgements
type: draw
size: 460 176.4
text 230 164.4 "" center bold size=7.2
text 130 151.4 "Sender" center bold size=6.8
text 330 151.4 "Receiver" center bold size=6.8
line 130 149 130 7 thin
line 330 149 330 7 thin
arrow 130 141 330 129 navy
text 122 135.9 "seq 101 to 200" right size=6.4
line 130 126 230 120 navy
text 236 113.9 "X" left bold size=8
text 122 120.9 "seq 201 to 300" right size=6.4
arrow 130 111 330 99 navy
text 122 105.9 "seq 301 to 400" right size=6.4
arrow 130 96 330 84 navy
text 122 90.9 "seq 401 to 500" right size=6.4
arrow 130 81 330 69 navy
text 122 75.9 "seq 501 to 600" right size=6.4
arrow 330 127 130 93 red
text 338 121.9 "ack 201" left size=6.4
arrow 330 97 130 63 red
text 338 91.9 "ack 201 (duplicate 1)" left size=6.4
arrow 330 82 130 48 red
text 338 76.9 "ack 201 (duplicate 2)" left size=6.4
arrow 330 67 130 33 red
text 338 61.9 "ack 201 (duplicate 3)" left size=6.4
arrow 130 29 330 17 navy
text 122 28.4 "three duplicates:" right bold size=6.4
text 122 19.4 "resend 201 to 300" right bold size=6.4
text 338 10.4 "then ack 601" left bold size=6.4
:::

## 4.4.7 TCP timers

| Timer | Use |
|---|---|
| **Retransmission** | Resends lost segments; RTO from the RTT. **Karn's algorithm:** do not use the RTT of a resent segment. **Exponential back-off:** RTO is doubled at each retransmission |
| **Persistence** | For a zero window: when it goes off, a **probe** of 1 byte is sent; the value is doubled up to 60 s |
| **Keepalive** | Against a long idle connection: after 2 hours a probe is sent; after 10 probes without an answer, every 75 s, the connection is closed |
| **TIME-WAIT (2MSL)** | During connection termination, so that the last ACK can be resent |

The timeout must be greater than the RTT, but the RTT changes. TCP measures a **SampleRTT** for segments that were sent only once (**Karn's algorithm**) and computes moving averages:

:::panel
DevRTT = 0.75 × DevRTT + 0.25 × |SampleRTT − EstimatedRTT|
EstimatedRTT = 0.875 × EstimatedRTT + 0.125 × SampleRTT
**TimeoutInterval = EstimatedRTT + 4 × DevRTT**
:::

:::note Example 8 (timeout)
EstimatedRTT = 100 ms, DevRTT = 10 ms. The next sample is 140 ms. Find the new timeout.
DevRTT = 0.75 × 10 + 0.25 × 40 = 17.5 ms (with the old estimate, as in the standard RFC 6298). EstimatedRTT = 87.5 + 17.5 = **105 ms**. Timeout = 105 + 4 × 17.5 = **175 ms**. It was 140 ms before.
:::

## 4.4.8 Congestion control in TCP

The actual size of the send window is:

:::panel
**Actual window size = minimum (rwnd, cwnd)**
rwnd: no overflow at the **receiver**. cwnd (**congestion window**): no congestion in the **network**.
:::

**Detecting congestion:** a **time-out** is the sign of a strong congestion; **three duplicate ACKs** are the sign of a weak congestion (some segments still arrive).

**Three algorithms (policies):**

1. **Slow start: exponential increase.** cwnd starts with one **maximum segment size (MSS)** and increases by 1 each time an ACK arrives. So it grows 1, 2, 4, 8, ... per round-trip time. It stops at the **slow-start threshold (ssthresh)**.
2. **Congestion avoidance: additive increase.** Each time the whole window is acknowledged (one round), cwnd increases by **one**: cwnd = cwnd + 1/cwnd for each ACK.
3. **Fast recovery** (optional): begins with three duplicate ACKs. Like congestion avoidance it is an additive increase, but cwnd increases with each duplicate ACK (after the three).

| Event | TCP Tahoe | TCP Reno |
|---|---|---|
| Time-out | ssthresh = cwnd/2, cwnd = 1, slow start | The same |
| Three duplicate ACKs | ssthresh = cwnd/2, cwnd = 1, slow start | ssthresh = cwnd/2, cwnd = ssthresh + 3, fast recovery; a new ACK: cwnd = ssthresh, congestion avoidance |

**NewReno TCP** is a later version: during the fast recovery it checks whether **more than one** segment of the window was lost.

:::fig The congestion window of TCP Reno: three duplicate ACKs after round 11, time-out after round 17
type: draw
size: 460 151
arrow 36 26.6 447 26.6 thin
arrow 36 26.6 36 141.6 thin
line 33 26.6 36 26.6 thin
text 30 24 "0" right size=6.2
line 33 45 36 45 thin
text 30 42.4 "4" right size=6.2
line 33 63.4 36 63.4 thin
text 30 60.8 "8" right size=6.2
line 33 81.8 36 81.8 thin
text 30 79.2 "12" right size=6.2
line 33 100.2 36 100.2 thin
text 30 97.6 "16" right size=6.2
line 33 118.6 36 118.6 thin
text 30 116 "20" right size=6.2
line 33 137 36 137 thin
text 30 134.4 "24" right size=6.2
text 51 15 "1" center size=6
line 51 26.6 51 23.6 thin
text 81 15 "3" center size=6
line 81 26.6 81 23.6 thin
text 111 15 "5" center size=6
line 111 26.6 111 23.6 thin
text 141 15 "7" center size=6
line 141 26.6 141 23.6 thin
text 171 15 "9" center size=6
line 171 26.6 171 23.6 thin
text 201 15 "11" center size=6
line 201 26.6 201 23.6 thin
text 231 15 "13" center size=6
line 231 26.6 231 23.6 thin
text 261 15 "15" center size=6
line 261 26.6 261 23.6 thin
text 291 15 "17" center size=6
line 291 26.6 291 23.6 thin
text 321 15 "19" center size=6
line 321 26.6 321 23.6 thin
text 351 15 "21" center size=6
line 351 26.6 351 23.6 thin
text 381 15 "23" center size=6
line 381 26.6 381 23.6 thin
text 411 15 "25" center size=6
line 411 26.6 411 23.6 thin
line 51 100.2 208.5 100.2 dash
line 208.5 77.2 298.5 77.2 dash
line 298.5 63.4 426 63.4 dash
pline 51.0 31.2 66.0 35.8 81.0 45 96.0 63.4 111.0 100.2 126.0 104.8 141.0 109.4 156.0 114 171.0 118.6 186.0 123.2 201.0 127.8 216.0 77.2 231.0 81.8 246.0 86.4 261.0 91 276.0 95.6 291.0 100.2 306.0 31.2 321.0 35.8 336.0 45 351.0 63.4 366.0 68 381.0 72.6 396.0 77.2 411.0 81.8 426.0 86.4 navy
circle 51 31.2 2 thin fill=blue
circle 66 35.8 2 thin fill=blue
circle 81 45 2 thin fill=blue
circle 96 63.4 2 thin fill=blue
circle 111 100.2 2 thin fill=blue
circle 126 104.8 2 thin fill=blue
circle 141 109.4 2 thin fill=blue
circle 156 114 2 thin fill=blue
circle 171 118.6 2 thin fill=blue
circle 186 123.2 2 thin fill=blue
circle 201 127.8 2 thin fill=blue
circle 216 77.2 2 thin fill=blue
circle 231 81.8 2 thin fill=blue
circle 246 86.4 2 thin fill=blue
circle 261 91 2 thin fill=blue
circle 276 95.6 2 thin fill=blue
circle 291 100.2 2 thin fill=blue
circle 306 31.2 2 thin fill=blue
circle 321 35.8 2 thin fill=blue
circle 336 45 2 thin fill=blue
circle 351 63.4 2 thin fill=blue
circle 366 68 2 thin fill=blue
circle 381 72.6 2 thin fill=blue
circle 396 77.2 2 thin fill=blue
circle 411 81.8 2 thin fill=blue
circle 426 86.4 2 thin fill=blue
text 41 139 "congestion window (segments)" left italic size=6.6
text 441 7 "transmission round" right italic size=6.6
text 57 104 "ssthresh = 16" left size=6.2
text 250.5 68.2 "ssthresh = 11" center size=6.2
text 390 54.4 "ssthresh = 8" center size=6.2
text 210 129.8 "three duplicate acks" left bold size=6.6
text 297 103.1 "timeout" left bold size=6.6
text 85.5 37.8 "slow start" left size=6.4
:::

:::note Example 9 (reading the graph)
In the figure, find: (a) the slow start rounds, (b) the congestion avoidance rounds, (c) the event after round 11, (d) the event after round 17, (e) the values of ssthresh.
(a) Rounds **1 to 5** and **18 to 21**. (b) **5 to 11, 12 to 17** and **21 to 26**. (c) cwnd falls from 22 to 11, so there were **three duplicate ACKs**. (d) cwnd falls to 1: a **timeout**. (e) First 16, then 22/2 = **11**, then 16/2 = **8**.
:::

**AIMD.** If we ignore slow start and fast recovery, the congestion window is **additive increase, multiplicative decrease**: cwnd = cwnd + 1/cwnd for each ACK, and cwnd = cwnd/2 at a loss. It is a **saw-tooth** pattern.

:::panel
Throughput = 0.75 W_{max}/RTT, with W_{max} = average window size when a congestion occurs
:::

:::note Example 10 (throughput of TCP)
MSS = 5 kB, RTT = 80 ms. The window grows from 1 (time-out) in slow start with ssthresh = 8. (a) What is cwnd in the rounds 1 to 7? (b) Congestion occurs at the average window of 16 MSS. Find the throughput.
(a) 1, 2, 4, 8 (slow start), then 9, 10, 11 (congestion avoidance).
(b) W_{max} = 16 × 5 kB = 80 kB. Throughput = 0.75 × 80 kB/0.08 s = **750 kB/s = 6 Mbps**.
:::

### Program 11: Leaky bucket

**Question.** Write a program for congestion control with the leaky bucket algorithm.

```
class LeakyBucket {
    public static void main(String[] args) {
        int capacity = Integer.parseInt(args[0]), rate = Integer.parseInt(args[1]);
        int content = 0;
        System.out.println("Time  arrived  dropped  sent  left in bucket");
        for (int t = 1; t < args.length - 1 || content > 0; t++) {
            int arrived = t + 1 < args.length ? Integer.parseInt(args[t + 1]) : 0;
            int accepted = Math.min(arrived, capacity - content);
            content += accepted;                            // the rest overflows
            int sent = Math.min(content, rate);             // constant output rate
            content -= sent;
            System.out.printf("%4d%9d%9d%6d%16d%n",
                              t, arrived, arrived - accepted, sent, content);
        }
    }
}
```

**Output:**

```
Time  arrived  dropped  sent  left in bucket
   1        5        0     3               2
   2        8        0     3               7
   3        4        1     3               7
   4        0        0     3               4
   5        6        0     3               7
   6        0        0     3               4
   7        0        0     3               1
   8        0        0     1               0
```

Run with `java LeakyBucket 10 3 5 8 4 0 6`: capacity 10, output rate 3, and the packets that arrive in each second. However irregular the input is, the output is at most 3 packets per second.

| Point | UDP | TCP |
|---|---|---|
| Connection | No | Yes, three-way handshake |
| Reliability | Best effort | Reliable, in order |
| Data | Messages | Byte stream |
| Header | 8 bytes | 20 to 60 bytes |
| Flow and congestion control | No | Yes |
| Speed | Fast, little overhead | Slower |
| Multicast, broadcast | Possible | Not possible |
| Examples | DNS, DHCP, SNMP, voice | HTTP, FTP, SMTP |

:::note Common mistakes in this module
- Saying that port numbers identify hosts. IP addresses identify hosts; ports identify processes.
- Writing the window of GBN as 2^{m}. It is at most 2^{m} − 1, and for SR at most 2^{m−1}.
- Mixing the meanings of ackNo: in GBN and TCP the next one expected; in SR the packet received.
- Forgetting that the length field of UDP includes the 8 bytes of the header.
- Numbering TCP segments 1, 2, 3. TCP numbers bytes.
- Forgetting that SYN and FIN consume one sequence number.
- Mixing flow control (rwnd, protects the receiver) and congestion control (cwnd, protects the network).
- Setting cwnd = 1 after three duplicate ACKs in Reno. This is Tahoe; Reno halves the window.
:::

# 4.5 Practice (with answers)

:::panel
1. **What is a socket address?** An IP address and a port number together.
2. **In which range is port 53?** Well-known (0 to 1023).
3. **What is the largest GBN window for m = 3?** 2^{3} − 1 = 7. For SR it is 4.
4. **The length field of a UDP header is 48. How many data bytes?** 48 − 8 = 40.
5. **A segment has the sequence number 5001 and 800 bytes of data. What is the acknowledgement number?** 5801.
6. **What does HLEN = 7 mean in TCP?** 7 × 4 = 28 bytes: 8 bytes of options.
7. **cwnd = 20, rwnd = 14. What is the actual window?** 14.
8. **ssthresh after a time-out with cwnd = 24?** 12, and cwnd = 1.
9. **Which timer prevents a deadlock with a zero window?** The persistence timer.
10. **Which transport protocol does DNS use for a normal query?** UDP, port 53.
:::

# Quick Revision

:::panel
- Transport layer: process-to-process; port numbers (16 bits): well-known, registered, dynamic.
- Socket address = IP address + port. Multiplexing: many to one; demultiplexing: one to many.
- Stop-and-Wait: window 1. GBN: send window 2^{m} − 1, receive window 1. SR: both 2^{m−1}.
- UDP: connectionless, 8-byte header, checksum with a pseudoheader, no flow or error control.
- TCP: stream, full duplex, connection-oriented, reliable; 20 to 60 bytes header; numbers count bytes.
- Connection: SYN, SYN + ACK, ACK; termination: FIN, FIN + ACK, ACK; half-close.
- Flow control: rwnd; silly window syndrome: Nagle, Clark, delayed ACK.
- Error control: checksum, ACK, RTO; three duplicate ACKs = fast retransmission.
- Congestion control: slow start, congestion avoidance, fast recovery; window = min(rwnd, cwnd); AIMD.
:::

# 4.6 Important Exam Questions

:::panel
1. Explain the services of the transport layer: process-to-process communication, addressing, multiplexing, flow, error and congestion control.
2. Explain the port numbers and the ICANN ranges. What is a socket address?
3. Compare connectionless and connection-oriented transport protocols.
4. Explain the Stop-and-Wait protocol at the transport layer. Find its efficiency.
5. Explain the Go-Back-N protocol with its windows. Why must the window be less than 2^{m}?
6. Explain the Selective-Repeat protocol. Compare it with Go-Back-N.
7. Explain the UDP user datagram and the services of UDP. What is the pseudoheader?
8. Explain the applications of UDP.
9. Explain the services and the features of TCP.
10. Explain the TCP segment format with a diagram.
11. Explain the connection establishment and termination of TCP. What is a SYN flooding attack?
12. Draw the state transition diagram of TCP and explain the states.
13. Explain flow control in TCP. What is the silly window syndrome, and how is it solved?
14. Explain error control in TCP: acknowledgements, RTO and fast retransmission.
15. Explain the TCP timers.
16. Explain congestion control in TCP: slow start, congestion avoidance and fast recovery. Compare Tahoe and Reno.
17. Write programs for a datagram socket and for the leaky bucket algorithm.
:::
