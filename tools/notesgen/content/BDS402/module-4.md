---
code: BDS402
subject: Computer Networks and Security
scheme: VTU 2022 Scheme
module: 4
title: The Transport Layer
syllabus: The Transport Layer: transport service, elements of transport protocol, simple transport protocol, Internet transport layer protocols: UDP and TCP. Connectionless transport: UDP, UDP segment structure, UDP checksum, principles of reliable data transfer. Connection-oriented transport TCP: the TCP connection, principles of congestion control with examples.
---

# 4.1 The Transport Service

The transport layer provides data transport from a **process** on the source machine to a **process** on the destination machine, with the desired reliability, independent of the physical networks in between. The software or hardware that does this work is the **transport entity**. It can be in the operating system kernel, in a library or on the network interface card.

There are two types of service: **connection-oriented** and **connectionless**, as in the network layer. Why is a separate layer needed?

- The transport code runs **entirely on the users' machines**, but the network layer runs mostly on the **routers**, over which the users have no control.
- If the network layer loses packets or a router crashes, the transport layer can detect it and repair it. So the transport service can be **more reliable** than the network service below it.
- Applications can use a **standard set of primitives** on many different networks.

The messages exchanged between transport entities are called **segments** (older name TPDU).

:::fig A segment inside a packet inside a frame
type: draw
size: 460 88.6
poly 30 62.6 108 62.6 108 82.6 30 82.6 thin fill=pink
text 69 70.1 "frame header" center bold size=7
poly 108 62.6 190 62.6 190 82.6 108 82.6 thin fill=cream
text 149 70.1 "packet header" center bold size=7
poly 190 62.6 276 62.6 276 82.6 190 82.6 thin fill=blue
text 233 70.1 "segment header" center bold size=7
poly 276 62.6 430 62.6 430 82.6 276 82.6 thin fill=green
text 353 70.1 "segment payload" center bold size=7
arrow 194 54.6 430 54.6 thin
arrow 430 54.6 194 54.6 thin
text 312 43 "segment" center size=6.8
arrow 108 36.6 430 36.6 thin
arrow 430 36.6 108 36.6 thin
text 269 25 "packet" center size=6.8
arrow 30 18.6 430 18.6 thin
arrow 430 18.6 30 18.6 thin
text 230 7 "frame" center size=6.8
:::

## 4.1.1 Transport service primitives

| Primitive | Packet sent | Meaning |
|---|---|---|
| **LISTEN** | (none) | Block until some process tries to connect |
| **CONNECT** | CONNECTION REQUEST | Actively try to establish a connection |
| **SEND** | DATA | Send information |
| **RECEIVE** | (none) | Block until a DATA packet arrives |
| **DISCONNECT** | DISCONNECT REQUEST | Request the release of the connection |

A server executes LISTEN. A client executes CONNECT, which sends a CONNECTION REQUEST; the server is unblocked and sends CONNECTION ACCEPTED. Then both sides can use SEND and RECEIVE. **Release** can be *asymmetric* (one side issues DISCONNECT and the connection is closed) or *symmetric* (each direction is closed separately).

## 4.1.2 Berkeley sockets

The socket primitives were first released in Berkeley UNIX 4.2BSD in 1983 and are the standard programming interface for TCP.

| Primitive | Meaning |
|---|---|
| **SOCKET** | Create a new communication endpoint |
| **BIND** | Associate a local address with the socket |
| **LISTEN** | Announce the willingness to accept connections; give the queue size |
| **ACCEPT** | Wait for an incoming connection; it returns a new socket |
| **CONNECT** | Actively try to establish a connection |
| **SEND** | Send some data over the connection |
| **RECEIVE** | Receive some data from the connection |
| **CLOSE** | Release the connection (symmetric) |

:::fig The socket calls of a server and a client (TCP)
type: draw
size: 460 194
poly 70 170 150 170 150 188 70 188 thin fill=blue
text 110 176.6 "server" center bold size=6.8
poly 310 170 390 170 390 188 310 188 thin fill=green
text 350 176.6 "client" center bold size=6.8
poly 67 145 153 145 153 161 67 161 thin fill=cream
text 110 150.6 "SOCKET" center size=6.8
arrow 110 145 110 138 navy
poly 67 122 153 122 153 138 67 138 thin fill=cream
text 110 127.6 "BIND" center size=6.8
arrow 110 122 110 115 navy
poly 67 99 153 99 153 115 67 115 thin fill=cream
text 110 104.6 "LISTEN" center size=6.8
arrow 110 99 110 92 navy
poly 67 76 153 76 153 92 67 92 thin fill=cream
text 110 81.6 "ACCEPT (waits)" center size=6.8
arrow 110 76 110 69 navy
poly 67 53 153 53 153 69 67 69 thin fill=cream
text 110 58.6 "RECEIVE" center size=6.8
arrow 110 53 110 46 navy
poly 67 30 153 30 153 46 67 46 thin fill=cream
text 110 35.6 "SEND" center size=6.8
arrow 110 30 110 23 navy
poly 67 7 153 7 153 23 67 23 thin fill=cream
text 110 12.6 "CLOSE" center size=6.8
poly 307 145 393 145 393 161 307 161 thin fill=cream
text 350 150.6 "SOCKET" center size=6.8
poly 307 76 393 76 393 92 307 92 thin fill=cream
text 350 81.6 "CONNECT" center size=6.8
poly 307 53 393 53 393 69 307 69 thin fill=cream
text 350 58.6 "SEND" center size=6.8
poly 307 30 393 30 393 46 307 46 thin fill=cream
text 350 35.6 "RECEIVE" center size=6.8
poly 307 7 393 7 393 23 307 23 thin fill=cream
text 350 12.6 "CLOSE" center size=6.8
arrow 350 145 350 92 navy
arrow 350 76 350 69 navy
arrow 350 53 350 46 navy
arrow 350 30 350 23 navy
arrow 307 84 153 84 red
text 230 86.4 "connection" center size=6.8
arrow 307 61 153 61 navy
text 230 63.4 "request" center size=6.8
arrow 153 38 307 38 navy
text 230 40.4 "reply" center size=6.8
:::

**Python program: a TCP client and server with sockets**

```
import socket, threading

def serve(listener):
    connection, client = listener.accept()        # blocks until a client connects
    with connection:
        while data := connection.recv(1024):      # empty data: the client has closed
            print("server received:", data.decode())
            connection.sendall(data.upper())

listener = socket.socket(socket.AF_INET, socket.SOCK_STREAM)     # SOCKET
listener.bind(("127.0.0.1", 0))                                  # BIND (any free port)
listener.listen()                                                # LISTEN
port = listener.getsockname()[1]
threading.Thread(target=serve, args=(listener,)).start()         # ACCEPT in a thread

with socket.create_connection(("127.0.0.1", port)) as s:         # SOCKET and CONNECT
    for text in ("hello server", "transport layer"):
        s.sendall(text.encode())                                 # SEND
        print("client received:", s.recv(1024).decode())         # RECEIVE
listener.close()                                                 # CLOSE
```

**Output:**

```
server received: hello server
client received: HELLO SERVER
server received: transport layer
client received: TRANSPORT LAYER
```

# 4.2 Elements of Transport Protocols

Transport protocols are similar to data link protocols: both do error control, sequencing and flow control. But there are important differences: the "channel" is a **whole network**, so explicit **addressing** is needed, connection establishment is complicated, packets can be **stored in the network** and arrive late, and there are a **large and varying number** of connections.

## 4.2.1 Addressing

The address of an endpoint in the transport layer is a **TSAP** (Transport Service Access Point); in the Internet it is called a **port**. The endpoint in the network layer is an **NSAP**, for example an IP address. Several TSAPs share one NSAP.

:::fig Addresses: TSAPs (ports) and NSAPs (IP addresses)
type: draw
size: 460 130.4
poly 15 7 205 7 205 115 15 115 thin fill=grey
poly 255 7 445 7 445 115 255 115 thin fill=grey
text 110 118.4 "host 1" center bold size=7.2
text 350 118.4 "host 2" center bold size=7.2
line 15 75 205 75 thin
text 18 98.4 "application layer" left italic size=5.8
line 15 43 205 43 thin
text 18 66.4 "transport layer" left italic size=5.8
text 18 34.4 "network layer" left italic size=5.8
line 255 75 445 75 thin
text 258 98.4 "application layer" left italic size=5.8
line 255 43 445 43 thin
text 258 66.4 "transport layer" left italic size=5.8
text 258 34.4 "network layer" left italic size=5.8
circle 110 93 14 thin fill=blue
text 110 90.4 "client" center bold size=6
circle 332 93 14 thin fill=green
text 332 90.4 "mail" center bold size=6
circle 400 93 14 thin fill=green
text 400 90.4 "web" center bold size=6
poly 106 71 114 71 114 79 106 79 thin fill=red
poly 106 71 114 71 114 79 106 79 thin fill=pink
text 118 63.4 "port 50112" left size=6
poly 328 71 336 71 336 79 328 79 thin fill=red
poly 328 71 336 71 336 79 328 79 thin fill=pink
text 340 63.4 "port 25" left size=6
poly 396 71 404 71 404 79 396 79 thin fill=red
poly 396 71 404 71 404 79 396 79 thin fill=pink
text 408 63.4 "port 80" left size=6
poly 106 39 114 39 114 47 106 47 thin fill=cream
poly 396 39 404 39 404 47 396 47 thin fill=cream
text 118 34.4 "NSAP (IP address)" left size=6
text 393 34.4 "NSAP (IP address)" right size=6
pline 110 71 110 13 400 13 red
arrow 400 13 400 71 red
:::

How does a client find the port of a server?

- **Well-known ports** for common services: 25 (SMTP), 80 (HTTP), 53 (DNS).
- A **portmapper:** the client asks it for the port of a service name. New services register with it.
- **Initial connection protocol:** a special **process server** (*inetd* in UNIX) listens on many ports at the same time and starts the right server when a request comes. So rarely used servers do not run all the time.

## 4.2.2 Connection establishment

The network can lose, delay and duplicate packets. The worst problem is the **delayed duplicate**: an old packet of an earlier connection arrives and is taken for a new one, for example "transfer money" a second time.

- The lifetime of packets is limited with a **hop counter** or a timestamp. After the time T (a small multiple of the true maximum lifetime) all traces of a packet are gone.
- Each host has a **time-of-day clock**, which runs even if the host crashes. The low-order bits of the clock are used as the **initial sequence number**. So an old number is not reused within the time T.

**Three-way handshake (Tomlinson, 1975).** Both sides do not have to begin with the same sequence number. Each side checks with the other that the connection request is really current.

:::fig Three-way handshake (red: old duplicates and rejections)
type: draw
size: 460 144.6
text 76 7 "(a) normal operation" center bold size=7
poly 2 123.6 46 123.6 46 138.6 2 138.6 thin fill=blue
text 24 128.7 "host 1" center bold size=6.6
line 24 123.6 24 19.6 thin
poly 106 123.6 150 123.6 150 138.6 106 138.6 thin fill=green
text 128 128.7 "host 2" center bold size=6.6
line 128 123.6 128 19.6 thin
arrow 24 113.6 128 105.6 navy
text 76 114 "CR (seq = x)" center size=6
arrow 128 87.6 24 79.6 navy
text 76 88 "ACK (seq = y, ack = x)" center size=6
arrow 24 61.6 128 53.6 navy
text 76 62 "DATA (seq = x, ack = y)" center size=6
text 76 25 "connection established" center italic size=6.2
text 230 7 "(b) old duplicate CR" center bold size=7
poly 156 123.6 200 123.6 200 138.6 156 138.6 thin fill=blue
text 178 128.7 "host 1" center bold size=6.6
line 178 123.6 178 19.6 thin
poly 260 123.6 304 123.6 304 138.6 260 138.6 thin fill=green
text 282 128.7 "host 2" center bold size=6.6
line 282 123.6 282 19.6 thin
arrow 178 113.6 282 105.6 red
text 230 114 "CR (seq = x) old" center size=6
arrow 282 87.6 178 79.6 navy
text 230 88 "ACK (seq = y, ack = x)" center size=6
arrow 178 61.6 282 53.6 red
text 230 62 "REJECT (ack = y)" center size=6
text 230 25 "host 1 refuses" center italic size=6.2
text 384 7 "(c) old CR and old DATA" center bold size=7
poly 310 123.6 354 123.6 354 138.6 310 138.6 thin fill=blue
text 332 128.7 "host 1" center bold size=6.6
line 332 123.6 332 19.6 thin
poly 414 123.6 458 123.6 458 138.6 414 138.6 thin fill=green
text 436 128.7 "host 2" center bold size=6.6
line 436 123.6 436 19.6 thin
arrow 332 113.6 436 105.6 red
text 384 114 "CR (seq = x) old" center size=6
arrow 436 91.6 332 83.6 navy
text 384 92 "ACK (seq = y, ack = x)" center size=6
arrow 332 69.6 436 61.6 red
text 384 70 "DATA (seq = x, ack = z) old" center size=6
arrow 332 49.6 436 41.6 red
text 384 50 "REJECT (ack = y)" center size=6
text 384 25 "z is not y: discarded" center italic size=6.2
:::

- (a) Host 1 chooses the sequence number x and sends a CONNECTION REQUEST (CR). Host 2 replies with an ACK of x and its own number y. Host 1 acknowledges y in its first data segment.
- (b) An old duplicate CR arrives at host 2. Host 1 knows nothing of it and rejects the ACK.
- (c) An old CR and an old DATA segment arrive. The data segment acknowledges z instead of y, so host 2 sees that it is old.

## 4.2.3 Connection release

**Asymmetric release** is abrupt: data that are still on the way can be lost. **Symmetric release** treats the connection as two separate directions; each side can say "I am done".

**The two-army problem.** Two parts of the blue army must attack at the same time, but their messengers can be captured by the white army between them. No protocol can make both sides sure, because the last message is never certain to have arrived. So a perfect release is **impossible**. In practice a three-way handshake with **timers** is used:

:::fig Releasing a connection: four cases
type: draw
size: 460 152.6
text 58 7 "(a) normal" center bold size=6.8
poly 2 132.6 42 132.6 42 146.6 2 146.6 thin fill=blue
text 22 137.4 "host 1" center bold size=6.2
line 22 132.6 22 20.6 thin
poly 74 132.6 114 132.6 114 146.6 74 146.6 thin fill=green
text 94 137.4 "host 2" center bold size=6.2
line 94 132.6 94 20.6 thin
arrow 22 118.6 94 111.6 navy
text 58 119 "DR" center size=6
arrow 94 96.6 22 89.6 navy
text 58 97 "DR" center size=6
arrow 22 74.6 94 67.6 navy
text 58 75 "ACK" center size=6
text 172 7 "(b) ACK lost" center bold size=6.8
poly 116 132.6 156 132.6 156 146.6 116 146.6 thin fill=blue
text 136 137.4 "host 1" center bold size=6.2
line 136 132.6 136 20.6 thin
poly 188 132.6 228 132.6 228 146.6 188 146.6 thin fill=green
text 208 137.4 "host 2" center bold size=6.2
line 208 132.6 208 20.6 thin
arrow 136 118.6 208 111.6 navy
text 172 119 "DR" center size=6
arrow 208 96.6 136 89.6 navy
text 172 97 "DR" center size=6
line 177.6 66.6 183.6 72.6 red
line 177.6 72.6 183.6 66.6 red
arrow 136 74.6 180.6 69.6 navy
text 164 75 "ACK" center size=6
text 194 40 "timeout:" center italic size=5.6
text 194 32 "release" center italic size=5.6
text 287 7 "(c) response lost" center bold size=6.8
poly 231 132.6 271 132.6 271 146.6 231 146.6 thin fill=blue
text 251 137.4 "host 1" center bold size=6.2
line 251 132.6 251 20.6 thin
poly 303 132.6 343 132.6 343 146.6 303 146.6 thin fill=green
text 323 137.4 "host 2" center bold size=6.2
line 323 132.6 323 20.6 thin
arrow 251 118.6 323 111.6 navy
text 287 119 "DR" center size=6
line 275.4 92.6 281.4 98.6 red
line 275.4 98.6 281.4 92.6 red
arrow 323 100.6 278.4 95.6 navy
text 295 101 "DR" center size=6
arrow 251 74.6 323 67.6 navy
text 287 75 "DR again" center size=6
arrow 323 56.6 251 49.6 navy
text 287 57 "DR" center size=6
arrow 251 38.6 323 31.6 navy
text 287 39 "ACK" center size=6
text 267 84 "timeout" center italic size=5.6
text 402 7 "(d) all later DRs lost" center bold size=6.8
poly 346 132.6 386 132.6 386 146.6 346 146.6 thin fill=blue
text 366 137.4 "host 1" center bold size=6.2
line 366 132.6 366 20.6 thin
poly 418 132.6 458 132.6 458 146.6 418 146.6 thin fill=green
text 438 137.4 "host 2" center bold size=6.2
line 438 132.6 438 20.6 thin
arrow 366 118.6 438 111.6 navy
text 402 119 "DR" center size=6
line 390.4 92.6 396.4 98.6 red
line 390.4 98.6 396.4 92.6 red
arrow 438 100.6 393.4 95.6 navy
text 410 101 "DR" center size=6
line 407.6 70.6 413.6 76.6 red
line 407.6 76.6 413.6 70.6 red
arrow 366 78.6 410.6 73.6 navy
text 394 79 "DR again" center size=6
line 407.6 52.6 413.6 58.6 red
line 407.6 58.6 413.6 52.6 red
arrow 366 60.6 410.6 55.6 navy
text 394 61 "DR again" center size=6
text 386 40 "N timeouts:" center italic size=5.6
text 386 32 "release" center italic size=5.6
text 424 40 "timeout:" center italic size=5.6
text 424 32 "release" center italic size=5.6
:::

- (b) If the final ACK is lost, the timer of host 2 releases the connection.
- (c) If the response is lost, the first side times out and starts again.
- (d) If everything is lost, the sender gives up after N attempts, and the other side times out too.
- If the first DR and all N retransmissions are lost, one side is still open: a **half-open connection**. It is closed by a rule such as: no segment for a certain time means release.

## 4.2.4 Error control and flow control

Error control (checksum, acknowledgement, retransmission, sequence numbers) and flow control (sliding window) are the same mechanisms as in the data link layer. But the checksum here is **end-to-end**: it protects the segment over the entire path, also inside the routers.

**Buffers.** The sender buffers all the segments until they are acknowledged. The receiver can use:

- **chained fixed-size buffers:** good if most segments have about the same size;
- **chained variable-size buffers:** better use of memory, more complicated;
- **one large circular buffer per connection:** good for heavily loaded connections.

For low-bandwidth bursty traffic (typing) buffers are taken when they are needed. For file transfer a full window of buffers is better. The receiver tells the sender the number of free buffers: **dynamic window management** (credits). The acknowledgement and the permission to send are separate.

## 4.2.5 Multiplexing and crash recovery

- **Multiplexing:** several transport connections share one network address.
- **Inverse multiplexing:** one connection is spread over several network paths to get more bandwidth or reliability. Example: **SCTP**.

:::fig Multiplexing and inverse multiplexing
type: draw
size: 460 127.6
poly 35 29.6 185 29.6 185 121.6 35 121.6 thin fill=grey
text 110 7 "(a) multiplexing" center bold size=7.2
line 35 89.6 185 89.6 thin
line 35 59.6 185 59.6 thin
poly 265 29.6 415 29.6 415 121.6 265 121.6 thin fill=grey
text 340 7 "(b) inverse multiplexing" center bold size=7.2
line 265 89.6 415 89.6 thin
line 265 59.6 415 59.6 thin
circle 65 105.6 9 thin fill=blue
text 65 103 "P1" center bold size=6.4
line 71.9 99.8 103.9 72.8 navy
circle 95 105.6 9 thin fill=blue
text 95 103 "P2" center bold size=6.4
line 98.3 97.2 107.1 75 navy
circle 125 105.6 9 thin fill=blue
text 125 103 "P3" center bold size=6.4
line 121.7 97.2 112.9 75 navy
circle 155 105.6 9 thin fill=blue
text 155 103 "P4" center bold size=6.4
line 148.1 99.8 116.1 72.8 navy
poly 102 63.6 118 63.6 118 71.6 102 71.6 thin fill=cream
arrow 110 63.6 110 21.6 red
text 116 43 "one network address" left size=6
circle 340 105.6 9 thin fill=blue
text 340 103 "P1" center bold size=6.4
line 340 96.6 340 75.6 navy
line 340 73.6 300 45.6 navy
poly 293 38.6 307 38.6 307 46.6 293 46.6 thin fill=cream
arrow 300 38.6 300 21.6 red
line 340 73.6 340 45.6 navy
poly 333 38.6 347 38.6 347 46.6 333 46.6 thin fill=cream
arrow 340 38.6 340 21.6 red
line 340 73.6 380 45.6 navy
poly 373 38.6 387 38.6 387 46.6 373 46.6 thin fill=cream
arrow 380 38.6 380 21.6 red
text 372 73 "several paths" left size=6
:::

**Crash recovery.** If a router crashes, the hosts repair the loss with their timers. If a **server** crashes and restarts, it has lost its state. The client must decide whether to repeat its last segment. The server does two separate things: send the ack (A) and write the data to the application (W). A crash (C) can occur between them, so there is always a case in which a segment is lost or duplicated. So recovery from a crash of the layer N can only be done by the **layer N + 1**.

# 4.3 A Simple Transport Protocol

This example protocol shows how the primitives of section 4.1 can be built on a reliable, connection-oriented network service.

**Service primitives:** LISTEN, CONNECT, SEND, RECEIVE and DISCONNECT, as library procedures.

**Packet types:**

| Network packet | Meaning |
|---|---|
| CALL REQUEST | Sent to establish a connection |
| CALL ACCEPTED | Response to CALL REQUEST |
| CLEAR REQUEST | Sent to release a connection |
| CLEAR CONFIRMATION | Response to CLEAR REQUEST |
| DATA | Used to transport data |
| CREDIT | Control packet for managing the window |

**States of a connection:**

| State | Meaning |
|---|---|
| IDLE | Not yet established |
| WAITING | CONNECT has been executed and a CALL REQUEST sent |
| QUEUED | A CALL REQUEST has arrived; no LISTEN yet |
| ESTABLISHED | The connection is open |
| SENDING | The user waits for permission to send a packet |
| RECEIVING | A RECEIVE has been done |
| DISCONNECTING | A DISCONNECT has been done locally |

**How it works:**

- The transport entity is described as a **finite state machine**. The events are: a primitive is executed, a packet arrives, or a timer expires. In each state each event has an action and a next state.
- **LISTEN:** if a CALL REQUEST is already QUEUED, it is accepted; otherwise the caller waits.
- **CONNECT:** a CALL REQUEST is sent and the state becomes WAITING. After CALL ACCEPTED it is ESTABLISHED.
- **RECEIVE** sends a **CREDIT** packet: this is the flow control. **SEND** is only allowed with a credit; without credit the state is SENDING (blocked). A long message is sent in several packets; the *more* bit is 0 in the last one.
- **DISCONNECT:** a CLEAR REQUEST is sent; the connection is IDLE again after CLEAR CONFIRMATION.

| Event | IDLE | WAITING | ESTABLISHED |
|---|---|---|---|
| CONNECT | Send CALL REQUEST, go to WAITING | - | - |
| CALL ACCEPTED arrives | - | Go to ESTABLISHED | - |
| SEND | - | - | Send DATA if there is a credit, else SENDING |
| RECEIVE | - | - | Send CREDIT, go to RECEIVING |
| DISCONNECT | - | - | Send CLEAR REQUEST, go to DISCONNECTING |

# 4.4 Connectionless Transport: UDP

The Internet has two main transport protocols: **UDP** (User Datagram Protocol), which is connectionless, and **TCP** (Transmission Control Protocol), which is connection-oriented.

## 4.4.1 Multiplexing and demultiplexing

- **Multiplexing** at the sender: data from different sockets are collected, each gets a header with port numbers, and the segments are passed to the network layer.
- **Demultiplexing** at the receiver: a segment is delivered to the correct socket.
- Ports have 16 bits: 0 to 65535. The ports 0 to 1023 are **well-known**.
- A **UDP socket** is identified by two values: destination IP address and destination port. A **TCP socket** is identified by **four** values: source IP address, source port, destination IP address, destination port.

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

## 4.4.2 Why use UDP?

UDP does only multiplexing, demultiplexing and a light error check. There is no handshake, no flow control, no congestion control and no retransmission. Advantages:

1. **Finer control** by the application over what data are sent and when.
2. **No connection establishment**, so no extra delay.
3. **No connection state**, so a server can support more clients.
4. **Small header:** 8 bytes (TCP: 20 bytes).

Used by DNS, SNMP, RIP, DHCP, and often by Internet telephony and video. An application can add its own reliability on top of UDP.

## 4.4.3 UDP segment structure

:::fig The UDP segment (32 bits per row)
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

- **Source and destination port** identify the processes. The source port is the return address.
- **Length:** the number of bytes of the header and the data (minimum 8).
- **Checksum:** detects errors in the header and the data.

**Python program: sending a UDP datagram**

```
import socket

server = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
server.bind(("127.0.0.1", 0))                 # no listen, no accept
client = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)

client.sendto(b"vtu", server.getsockname())   # no connection is set up
data, address = server.recvfrom(1024)         # the sender's address comes with it
server.sendto(data[::-1], address)
print("reply:", client.recvfrom(1024)[0].decode())
server.close(); client.close()
```

**Output:**

```
reply: utv
```

## 4.4.4 UDP checksum

**Sender:** add all the 16-bit words in **one's complement arithmetic** (a carry out of the top bit is added to the lowest bit). The **one's complement** (inverted bits) of the sum is the checksum.

**Receiver:** add all the words **and** the checksum. The result must be sixteen 1s: FFFF. If one of the bits is 0, there is an error.

A **pseudoheader** with the IP addresses, the protocol number (17) and the length is included in the calculation, so that misdelivered packets are detected.

:::note Example 1 (UDP checksum)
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

UDP detects errors but does not repair them: the segment is discarded or passed on with a warning. Why is there a checksum at all, if Ethernet has a CRC? Because not every link checks errors, and bits can be damaged in the memory of a router. This is the **end-end principle**: some functions can be done completely only at the ends.

**Python program: Internet checksum**

```
def checksum(words):                          # 16-bit one's complement sum
    total = 0
    for w in words:
        total += w
        total = (total & 0xFFFF) + (total >> 16)   # add the carry
    return total ^ 0xFFFF

words = [0x4D2A, 0xC35B, 0x9E11]
c = checksum(words)
print(f"checksum {c:04X} = {c:016b}")
print(f"receiver, no error : {checksum(words + [c]):04X} (0000 = accepted)")
words[1] ^= 0x0100                            # one bit is changed on the way
print(f"receiver, one error: {checksum(words + [c]):04X}")
```

**Output:**

```
checksum 5168 = 0101000101101000
receiver, no error : 0000 (0000 = accepted)
receiver, one error: 0100
```

# 4.5 Principles of Reliable Data Transfer

The upper layer sees a **reliable channel**: no bits are changed or lost, and all are delivered in the order in which they were sent. The **reliable data transfer protocol (rdt)** must give this service, although the layer below is unreliable.

:::fig Reliable data transfer over an unreliable channel
type: draw
size: 460 122
poly 25 96 135 96 135 116 25 116 thin fill=blue
text 80 103.6 "sending process" center bold size=6.8
poly 325 96 435 96 435 116 325 116 thin fill=green
text 380 103.6 "receiving process" center bold size=6.8
poly 20 49 140 49 140 75 20 75 thin fill=cream
text 80 63.9 "reliable data transfer" center bold size=6.8
text 80 55.3 "protocol (sender)" center bold size=6.8
poly 320 49 440 49 440 75 320 75 thin fill=cream
text 380 63.9 "reliable data transfer" center bold size=6.8
text 380 55.3 "protocol (receiver)" center bold size=6.8
poly 15 7 445 7 445 25 15 25 thin fill=pink
text 230 13.6 "unreliable channel (errors, loss)" center bold size=6.8
arrow 80 96 80 75 navy
text 86 82.4 "rdt_send(data)" left size=6.4
arrow 380 75 380 96 navy
text 374 82.4 "deliver_data(data)" right size=6.4
arrow 64 49 64 25 navy
text 70 34.4 "udt_send(packet)" left size=6.4
arrow 396 25 396 49 navy
text 390 34.4 "rdt_rcv(packet)" right size=6.4
:::

The protocols are developed step by step as finite state machines (FSM).

## 4.5.1 rdt 1.0: a perfectly reliable channel

The sender takes data from above, makes a packet and sends it. The receiver takes the packet, extracts the data and delivers them. No feedback is needed.

## 4.5.2 rdt 2.0: a channel with bit errors

Three new mechanisms are needed (**ARQ protocols**, automatic repeat request):

1. **Error detection** with a checksum;
2. **Receiver feedback:** positive (**ACK**) and negative (**NAK**) acknowledgements;
3. **Retransmission** of a packet that was received in error.

:::fig The protocol rdt 2.0 for a channel with bit errors
type: draw
size: 460 132
poly 112 75.6 111.6 78.5 110.6 81.3 108.8 84 106.4 86.6 103.3 89 99.7 91.2 95.6 93.1 91 94.7 86.1 95.9 80.9 96.9 75.5 97.4 70 97.6 64.5 97.4 59.1 96.9 53.9 95.9 49 94.7 44.4 93.1 40.3 91.2 36.7 89 33.6 86.6 31.2 84 29.4 81.3 28.4 78.5 28 75.6 28.4 72.7 29.4 69.9 31.2 67.2 33.6 64.6 36.7 62.2 40.3 60 44.4 58.1 49 56.5 53.9 55.3 59.1 54.3 64.5 53.8 70 53.6 75.5 53.8 80.9 54.3 86.1 55.3 91 56.5 95.6 58.1 99.7 60 103.3 62.2 106.4 64.6 108.8 67.2 110.6 69.9 111.6 72.7 thin fill=blue
text 70 77.5 "wait for call" center bold size=6.6
text 70 68.9 "from above" center bold size=6.6
poly 272 75.6 271.6 78.5 270.6 81.3 268.8 84 266.4 86.6 263.3 89 259.7 91.2 255.6 93.1 251 94.7 246.1 95.9 240.9 96.9 235.5 97.4 230 97.6 224.5 97.4 219.1 96.9 213.9 95.9 209 94.7 204.4 93.1 200.3 91.2 196.7 89 193.6 86.6 191.2 84 189.4 81.3 188.4 78.5 188 75.6 188.4 72.7 189.4 69.9 191.2 67.2 193.6 64.6 196.7 62.2 200.3 60 204.4 58.1 209 56.5 213.9 55.3 219.1 54.3 224.5 53.8 230 53.6 235.5 53.8 240.9 54.3 246.1 55.3 251 56.5 255.6 58.1 259.7 60 263.3 62.2 266.4 64.6 268.8 67.2 270.6 69.9 271.6 72.7 thin fill=cream
text 230 77.5 "wait for" center bold size=6.6
text 230 68.9 "ACK or NAK" center bold size=6.6
poly 438 75.6 437.6 78.5 436.6 81.3 434.8 84 432.4 86.6 429.3 89 425.7 91.2 421.6 93.1 417 94.7 412.1 95.9 406.9 96.9 401.5 97.4 396 97.6 390.5 97.4 385.1 96.9 379.9 95.9 375 94.7 370.4 93.1 366.3 91.2 362.7 89 359.6 86.6 357.2 84 355.4 81.3 354.4 78.5 354 75.6 354.4 72.7 355.4 69.9 357.2 67.2 359.6 64.6 362.7 62.2 366.3 60 370.4 58.1 375 56.5 379.9 55.3 385.1 54.3 390.5 53.8 396 53.6 401.5 53.8 406.9 54.3 412.1 55.3 417 56.5 421.6 58.1 425.7 60 429.3 62.2 432.4 64.6 434.8 67.2 436.6 69.9 437.6 72.7 thin fill=green
text 396 77.5 "wait for call" center bold size=6.6
text 396 68.9 "from below" center bold size=6.6
pline 78 97.6 78 117.6 222 117.6 navy
arrow 222 117.6 222 97.6 navy
text 150 120 "data from above: make packet, send it" center size=6.2
pline 222 53.6 222 33.6 78 33.6 navy
arrow 78 33.6 78 53.6 navy
text 150 23 "ACK received" center size=6.2
pline 268 85.6 296 85.6 296 65.6 red
arrow 296 65.6 268 65.6 red
text 292 51 "NAK: send" center size=6.2
text 292 43 "it again" center size=6.2
pline 404 97.6 404 117.6 388 117.6 red
arrow 388 117.6 388 97.6 red
text 396 120 "corrupt: send NAK" center size=6.2
pline 388 53.6 388 33.6 404 33.6 navy
arrow 404 33.6 404 53.6 navy
text 396 23 "correct: deliver, send ACK" center size=6.2
text 150 7 "(a) sender" center bold size=7.2
text 396 7 "(b) receiver" center bold size=7.2
:::

The sender cannot take new data while it waits: it is a **stop-and-wait** protocol. **Fatal flaw:** the ACK or NAK itself can be corrupted.

- **rdt 2.1:** the sender repeats the packet if the feedback is corrupted. A **1-bit sequence number** tells the receiver whether the packet is new or a duplicate.
- **rdt 2.2:** without NAKs. The receiver sends an ACK with the **number of the last correct packet**. A duplicate ACK has the same meaning as a NAK.

## 4.5.3 rdt 3.0: a channel with errors and loss

The sender waits a reasonable time for the ACK. If none arrives, it sends the packet again. This needs a **countdown timer**. It does not matter whether the packet was lost, the ACK was lost, or both were only delayed; duplicates are handled by the sequence numbers 0 and 1. The protocol is also called the **alternating-bit protocol**.

:::fig The sender of rdt 3.0, the alternating-bit protocol
type: draw
size: 460 145.6
poly 146 119.6 145.6 122.2 144.4 124.8 142.5 127.3 139.8 129.6 136.5 131.8 132.5 133.7 128 135.5 123 136.9 117.6 138.1 111.9 138.9 106 139.4 100 139.6 94 139.4 88.1 138.9 82.4 138.1 77 136.9 72 135.5 67.5 133.7 63.5 131.8 60.2 129.6 57.5 127.3 55.6 124.8 54.4 122.2 54 119.6 54.4 117 55.6 114.4 57.5 111.9 60.2 109.6 63.5 107.4 67.5 105.5 72 103.7 77 102.3 82.4 101.1 88.1 100.3 94 99.8 100 99.6 106 99.8 111.9 100.3 117.6 101.1 123 102.3 128 103.7 132.5 105.5 136.5 107.4 139.8 109.6 142.5 111.9 144.4 114.4 145.6 117 thin fill=blue
text 100 121.5 "wait for call 0" center bold size=6.8
text 100 112.9 "from above" center bold size=6.8
poly 396 119.6 395.6 122.2 394.4 124.8 392.5 127.3 389.8 129.6 386.5 131.8 382.5 133.7 378 135.5 373 136.9 367.6 138.1 361.9 138.9 356 139.4 350 139.6 344 139.4 338.1 138.9 332.4 138.1 327 136.9 322 135.5 317.5 133.7 313.5 131.8 310.2 129.6 307.5 127.3 305.6 124.8 304.4 122.2 304 119.6 304.4 117 305.6 114.4 307.5 111.9 310.2 109.6 313.5 107.4 317.5 105.5 322 103.7 327 102.3 332.4 101.1 338.1 100.3 344 99.8 350 99.6 356 99.8 361.9 100.3 367.6 101.1 373 102.3 378 103.7 382.5 105.5 386.5 107.4 389.8 109.6 392.5 111.9 394.4 114.4 395.6 117 thin fill=cream
text 350 121.5 "wait for" center bold size=6.8
text 350 112.9 "ACK 0" center bold size=6.8
poly 396 35.6 395.6 38.2 394.4 40.8 392.5 43.3 389.8 45.6 386.5 47.8 382.5 49.7 378 51.5 373 52.9 367.6 54.1 361.9 54.9 356 55.4 350 55.6 344 55.4 338.1 54.9 332.4 54.1 327 52.9 322 51.5 317.5 49.7 313.5 47.8 310.2 45.6 307.5 43.3 305.6 40.8 304.4 38.2 304 35.6 304.4 33 305.6 30.4 307.5 27.9 310.2 25.6 313.5 23.4 317.5 21.5 322 19.7 327 18.3 332.4 17.1 338.1 16.3 344 15.8 350 15.6 356 15.8 361.9 16.3 367.6 17.1 373 18.3 378 19.7 382.5 21.5 386.5 23.4 389.8 25.6 392.5 27.9 394.4 30.4 395.6 33 thin fill=blue
text 350 37.5 "wait for call 1" center bold size=6.8
text 350 28.9 "from above" center bold size=6.8
poly 146 35.6 145.6 38.2 144.4 40.8 142.5 43.3 139.8 45.6 136.5 47.8 132.5 49.7 128 51.5 123 52.9 117.6 54.1 111.9 54.9 106 55.4 100 55.6 94 55.4 88.1 54.9 82.4 54.1 77 52.9 72 51.5 67.5 49.7 63.5 47.8 60.2 45.6 57.5 43.3 55.6 40.8 54.4 38.2 54 35.6 54.4 33 55.6 30.4 57.5 27.9 60.2 25.6 63.5 23.4 67.5 21.5 72 19.7 77 18.3 82.4 17.1 88.1 16.3 94 15.8 100 15.6 106 15.8 111.9 16.3 117.6 17.1 123 18.3 128 19.7 132.5 21.5 136.5 23.4 139.8 25.6 142.5 27.9 144.4 30.4 145.6 33 thin fill=cream
text 100 37.5 "wait for" center bold size=6.8
text 100 28.9 "ACK 1" center bold size=6.8
arrow 147 119.6 303 119.6 navy
text 225 131 "data: send packet 0," center size=6.4
text 225 122 "start timer" center size=6.4
arrow 350 99.1 350 56.6 navy
text 344 75 "ACK 0: stop timer" right size=6.4
arrow 303 35.6 147 35.6 navy
text 225 48 "data: send packet 1," center size=6.4
text 225 39 "start timer" center size=6.4
arrow 100 56.6 100 99.1 navy
text 106 75 "ACK 1: stop timer" left size=6.4
pline 397 125.6 424 125.6 424 111.6 red
arrow 424 111.6 396 111.6 red
text 410 99 "timeout: send 0" center size=6.2
text 410 91 "again, start timer" center size=6.2
pline 53 41.6 26 41.6 26 27.6 red
arrow 26 27.6 54 27.6 red
text 44 15 "timeout: send 1" center size=6.2
text 44 7 "again, start timer" center size=6.2
:::

| Protocol | Channel | New mechanism |
|---|---|---|
| rdt 1.0 | Perfect | None |
| rdt 2.0 | Bit errors | Checksum, ACK and NAK, retransmission |
| rdt 2.1 | Bit errors, also in ACK and NAK | Sequence number 0 or 1 |
| rdt 2.2 | As above | Numbered ACKs, no NAK |
| rdt 3.0 | Bit errors and loss | Timer |

## 4.5.4 Performance and pipelining

With the packet length L, the rate R and the round-trip time RTT, the utilization of a stop-and-wait sender is

**U = (L/R)/(RTT + L/R)**

:::note Example 2 (stop-and-wait performance)
Packets of 1250 bytes are sent over a 100-Mbps path with an RTT of 20 ms. Find the utilization and the throughput. How many packets must be in the pipe for full use?
L/R = 10 000/10^{8} = 0.1 ms. U = 0.1/20.1 = **0.5%**. Throughput = 10 000 bits/20.1 ms = **498 kbps**, although the line can carry 100 Mbps.
Full use: 20.1/0.1 = **201 packets**.
:::

The solution is **pipelining**: several packets are sent without waiting for ACKs. Then a larger range of sequence numbers and buffers are needed. The two basic methods were explained in Module 2:

- **Go-Back-N:** at most N unacknowledged packets; **cumulative ACK**; one timer for the oldest packet; after a timeout all the packets of the window are sent again. The receiver discards packets that are out of order.
- **Selective repeat:** each packet is acknowledged separately and has its own timer; the receiver buffers packets that are out of order. The window must be at most **half** of the number space.

| Mechanism | Use |
|---|---|
| Checksum | Detects bit errors |
| Timer | Detects loss |
| Sequence number | Detects gaps and duplicates |
| Acknowledgement | Tells the sender what has arrived |
| Negative acknowledgement | Tells what has not arrived correctly |
| Window, pipelining | Better utilization, flow control |

# 4.6 Connection-Oriented Transport: TCP

## 4.6.1 The TCP connection

- **Connection-oriented:** two processes "shake hands" before they send data. The connection state exists only in the two end systems, not in the routers.
- **Full duplex:** data can flow in both directions at the same time.
- **Point-to-point:** one sender and one receiver; multicasting is not possible.
- **Reliable byte stream:** TCP has no message boundaries.
- The data go to the **send buffer**. TCP takes chunks and forms segments. The largest amount of data in a segment is the **maximum segment size (MSS)**, typically 1460 bytes (Ethernet MTU 1500 − 40 bytes of TCP and IP headers).

## 4.6.2 TCP segment structure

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

TCP acknowledges bytes up to the first missing byte: **cumulative acknowledgements**. Often an ACK is **piggybacked** on a data segment.

## 4.6.3 Round-trip time and timeout

The timeout must be greater than the RTT, but the RTT changes. TCP measures a **SampleRTT** for segments that were sent only once (**Karn's algorithm**) and computes moving averages:

:::panel
DevRTT = 0.75 × DevRTT + 0.25 × |SampleRTT − EstimatedRTT|
EstimatedRTT = 0.875 × EstimatedRTT + 0.125 × SampleRTT
**TimeoutInterval = EstimatedRTT + 4 × DevRTT**
:::

:::note Example 3 (timeout)
EstimatedRTT = 100 ms, DevRTT = 10 ms. The next sample is 140 ms. Find the new timeout.
DevRTT = 0.75 × 10 + 0.25 × 40 = 17.5 ms (with the old estimate, as in the standard RFC 6298). EstimatedRTT = 87.5 + 17.5 = **105 ms**. Timeout = 105 + 4 × 17.5 = **175 ms**. It was 140 ms before.
:::

**Python program: RTT estimation**

```
def follow(samples, srtt=100.0, dev=10.0):    # milliseconds
    print("sample  estimated  deviation  timeout")
    for s in samples:
        dev = 0.75 * dev + 0.25 * abs(s - srtt)
        srtt = 0.875 * srtt + 0.125 * s
        print(f"{s:6} {srtt:10.1f} {dev:10.1f} {srtt + 4 * dev:8.1f}")

follow([140, 100, 105, 220, 110, 100])
```

**Output:**

```
sample  estimated  deviation  timeout
   140      105.0       17.5    175.0
   100      104.4       14.4    161.9
   105      104.5       10.9    148.2
   220      118.9       37.1    267.3
   110      117.8       30.0    238.0
   100      115.6       27.0    223.5
```

One late sample (220 ms) increases the timeout strongly; then it falls slowly.

## 4.6.4 Reliable data transfer in TCP

TCP uses pipelining, cumulative ACKs and a **single timer** for the oldest unacknowledged segment. The sender reacts to three events:

1. **Data from the application:** make a segment, start the timer if it is not running.
2. **Timeout:** send again the segment with the smallest sequence number that is not acknowledged; the timeout interval is **doubled**.
3. **ACK received:** move the window forward; restart the timer if there are still unacknowledged segments.

**Fast retransmit.** A receiver that gets a segment out of order at once sends a **duplicate ACK** for the last byte in order. If the sender receives **three duplicate ACKs**, it sends the missing segment again **before** its timer expires.

TCP is a mixture of go-back-N and selective repeat: it has cumulative ACKs, but usually only one segment is repeated, and most receivers buffer segments that are out of order.

## 4.6.5 Flow control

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

:::note Example 4 (window and throughput)
Without the window scale option the receive window is at most 65 535 bytes. What is the largest throughput with an RTT of 50 ms?
One window per RTT: 65 535 × 8/0.05 = **10.5 Mbps**, however fast the line is. So fast networks need the window scale option.
:::

**Problems with small segments:**

- **Silly window syndrome:** the application reads one byte at a time, and the receiver announces a window of 1 byte. **Clark's solution:** the receiver waits until it has space for a full segment or half of its buffer.
- **Nagle's algorithm:** the sender sends the first small piece and buffers the rest until the ACK comes or a full segment is ready.

## 4.6.6 TCP connection management

:::fig TCP connection management
type: draw
size: 460 162.6
poly 38 140.6 94 140.6 94 156.6 38 156.6 thin fill=blue
text 66 146 "client" center bold size=7.2
line 66 140.6 66 18.6 thin
poly 158 140.6 214 140.6 214 156.6 158 156.6 thin fill=green
text 186 146 "server" center bold size=7.2
line 186 140.6 186 18.6 thin
poly 262 140.6 318 140.6 318 156.6 262 156.6 thin fill=blue
text 290 146 "client" center bold size=7.2
line 290 140.6 290 18.6 thin
poly 382 140.6 438 140.6 438 156.6 382 156.6 thin fill=green
text 410 146 "server" center bold size=7.2
line 410 140.6 410 18.6 thin
arrow 66 124.6 186 116.6 navy
text 126 125 "SYN = 1, seq = 500" center size=6.2
arrow 186 96.6 66 88.6 red
text 126 97 "SYN = 1, seq = 900, ack = 501" center size=6.2
arrow 66 68.6 186 60.6 navy
text 126 69 "seq = 501, ack = 901" center size=6.2
arrow 290 128.6 410 120.6 navy
text 350 129 "FIN" center size=6.2
arrow 410 110.6 290 102.6 red
text 350 111 "ACK" center size=6.2
arrow 410 86.6 290 78.6 red
text 350 87 "FIN" center size=6.2
arrow 290 66.6 410 58.6 navy
text 350 67 "ACK" center size=6.2
text 126 32 "data can now flow" center italic size=6.2
text 284 44 "timed wait" right italic size=6.2
text 284 36 "(for example 30 s)" right italic size=6.2
text 284 24 "closed" right bold size=6.2
text 416 50 "closed" left bold size=6.2
text 126 7 "(a) opening: three-way handshake" center bold size=7
text 350 7 "(b) closing: four segments" center bold size=7
:::

**Opening (three-way handshake):**

1. The client sends a segment with **SYN = 1** and a random initial sequence number, here 500.
2. The server allocates buffers and answers with **SYN = 1, ACK = 501** and its own number 900 (**SYNACK** segment).
3. The client sends **ACK = 901**. SYN is 0; this segment can already carry data.

**Closing:** each side sends a **FIN**, which the other side acknowledges. After the last ACK the client waits in the state TIME_WAIT (30 s to 2 minutes), so that it can repeat the ACK if it is lost.

**SYN flood attack:** an attacker sends many SYN segments and never completes the third step, so that the server uses up its memory. Defence: **SYN cookies**; the server computes its initial sequence number from the addresses and a secret and keeps no state until the ACK arrives.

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

# 4.7 Principles of Congestion Control

If too many sources send too much data too fast, the buffers of the routers overflow. Retransmission treats the symptom (loss) but not the cause.

## 4.7.1 The causes and the costs of congestion

:::fig Costs of congestion
type: draw
size: 460 134
arrow 28 40.6 132 40.6 thin
arrow 28 40.6 28 124.6 thin
text 128 29 "load" right italic size=6.4
text 32 122 "throughput" left italic size=6.4
pline 28.0 40.6 98.0 104.6 128.0 104.6 navy
text 76 16 "(a) the throughput is never" center bold size=6.4
text 76 7 "greater than the capacity" center bold size=6.4
arrow 180 40.6 284 40.6 thin
arrow 180 40.6 180 124.6 thin
text 280 29 "load" right italic size=6.4
text 184 122 "delay" left italic size=6.4
pline 180.0 48.6 181.8 48.7 183.5 48.8 185.2 48.9 187.0 49 188.8 49.1 190.5 49.2 192.2 49.3 194.0 49.5 195.8 49.6 197.5 49.7 199.2 49.9 201.0 50.1 202.8 50.2 204.5 50.4 206.2 50.6 208.0 50.9 209.8 51.1 211.5 51.4 213.2 51.7 215.0 52 216.8 52.4 218.5 52.8 220.2 53.2 222.0 53.7 223.8 54.3 225.5 54.9 227.2 55.7 229.0 56.5 230.8 57.6 232.5 58.8 234.2 60.3 236.0 62.2 237.8 64.6 239.5 67.9 241.2 72.4 243.0 79.2 244.8 90.5 246.5 113.2 red
line 250 40.6 250 120.6 dash
text 254 84 "capacity" left size=6.2
text 228 16 "(b) the queueing delay grows" center bold size=6.4
text 228 7 "without limit near capacity" center bold size=6.4
arrow 332 40.6 436 40.6 thin
arrow 332 40.6 332 124.6 thin
text 432 29 "load" right italic size=6.4
text 336 122 "useful throughput" left italic size=6.4
pline 332.0 40.6 333.6 43.1 335.2 45.7 336.8 48.2 338.4 50.8 340.0 53.3 341.6 55.8 343.2 58.4 344.8 60.9 346.4 63.5 348.0 66 349.6 68.5 351.2 71.1 352.8 73.6 354.4 76.2 356.0 78.7 357.6 81.2 359.2 83.8 360.8 86.3 362.4 88.9 364.0 91.4 365.6 93.9 367.2 95.4 368.8 94.8 370.4 93.8 372.0 92.7 373.6 91.3 375.2 89.8 376.8 88.1 378.4 86.4 380.0 84.6 381.6 82.7 383.2 80.8 384.8 78.9 386.4 76.9 388.0 75 389.6 73.1 391.2 71.2 392.8 69.4 394.4 67.6 396.0 65.9 397.6 64.2 399.2 62.6 400.8 61.1 402.4 59.6 404.0 58.2 405.6 56.9 407.2 55.6 408.8 54.4 410.4 53.3 412.0 52.2 413.6 51.3 415.2 50.3 416.8 49.5 418.4 48.7 420.0 48 421.6 47.3 423.2 46.7 424.8 46.1 426.4 45.5 428.0 45.1 red
text 380 16 "(c) four flows, two hops each:" center bold size=6.4
text 380 7 "collapse at high load" center bold size=6.4
:::

- **Scenario 1: two senders, one router with infinite buffers.** Each connection can get at most half of the capacity R/2. **Cost:** large **queueing delays** when the arrival rate is near the capacity.
- **Scenario 2: two senders, one router with finite buffers.** Packets are dropped and must be sent again. **Costs:** retransmissions for dropped packets; and unneeded retransmissions after a premature timeout, so that the router forwards copies that nobody needs.
- **Scenario 3: four senders, several routers and paths of two hops.** At high load the first-hop traffic takes the buffers from the traffic that has already crossed one router. **Cost:** if a packet is dropped, all the capacity used on the way to that point was **wasted**. The useful throughput goes to zero.

## 4.7.2 Two approaches

- **End-to-end congestion control:** the network gives no explicit help. The end systems conclude from loss and delay that there is congestion. **TCP** works in this way.
- **Network-assisted congestion control:** the routers give explicit feedback, directly to the sender (choke packet) or with a mark in the packet that the receiver returns to the sender.

**Example: ATM ABR (available bit rate).** The sender puts **RM cells** (resource management) between the data cells, one for every 32 data cells. A switch gives feedback in three ways:

- the **EFCI bit** in a data cell is set to 1 by a congested switch;
- the bits **CI** (congestion indication) and **NI** (no increase) in the RM cells;
- the **ER** field (explicit rate): a switch can lower it, so it ends with the smallest rate that all the switches on the path can support.

The receiver returns the RM cells to the sender, which adjusts its rate.

## 4.7.3 TCP congestion control

The sender keeps a variable **congestion window (cwnd)**:

**LastByteSent − LastByteAcked ≤ min(cwnd, rwnd)**

So the rate is about cwnd/RTT. ACKs that arrive mean "all is well": cwnd is increased (**self-clocking**). A **loss** (timeout or three duplicate ACKs) means congestion: cwnd is decreased. The algorithm has three parts.

1. **Slow start.** cwnd begins at 1 MSS and grows by 1 MSS for every ACK, so it **doubles every RTT**. It ends when cwnd reaches the threshold **ssthresh**, or at a loss.
2. **Congestion avoidance.** cwnd grows by only **1 MSS per RTT** (linear).
3. **Fast recovery.** After three duplicate ACKs, ssthresh = cwnd/2 and cwnd = ssthresh (+ 3 MSS while the recovery lasts). Then congestion avoidance continues.

| Event | TCP Tahoe | TCP Reno |
|---|---|---|
| Timeout | ssthresh = cwnd/2, cwnd = 1, slow start | The same |
| Three duplicate ACKs | ssthresh = cwnd/2, cwnd = 1, slow start | ssthresh = cwnd/2, cwnd = ssthresh, fast recovery |

:::fig The congestion window of TCP Reno (output of the program)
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

:::note Example 5 (reading the graph)
In the figure, find: (a) the slow start rounds, (b) the congestion avoidance rounds, (c) the event after round 11, (d) the event after round 17, (e) the values of ssthresh.
(a) Rounds **1 to 5** and **18 to 21**. (b) **5 to 11, 12 to 17** and **21 to 26**. (c) cwnd falls from 22 to 11, so there were **three duplicate ACKs**. (d) cwnd falls to 1: a **timeout**. (e) First 16, then 22/2 = **11**, then 16/2 = **8**.
:::

**Python program: congestion window of Reno and Tahoe**

```
def tcp(events, rounds, ssthresh=16, reno=True):
    cwnd, trace = 1, []
    for r in range(1, rounds + 1):
        trace.append(cwnd)
        event = events.get(r)
        if event == "timeout":
            ssthresh, cwnd = max(cwnd // 2, 2), 1
        elif event == "3 dup":                  # three duplicate acks
            ssthresh = max(cwnd // 2, 2)
            cwnd = ssthresh if reno else 1
        elif cwnd < ssthresh:
            cwnd = min(2 * cwnd, ssthresh)      # slow start
        else:
            cwnd += 1                           # congestion avoidance
    return trace

events = {11: "3 dup", 17: "timeout"}
print("Reno :", *tcp(events, 26))
print("Tahoe:", *tcp(events, 26, reno=False))
```

**Output:**

```
Reno : 1 2 4 8 16 17 18 19 20 21 22 11 12 13 14 15 16 1 2 4 8 9 10 11 12 13
Tahoe: 1 2 4 8 16 17 18 19 20 21 22 1 2 4 8 11 12 1 2 4 6 7 8 9 10 11
```

**AIMD.** Without slow start, cwnd increases by 1 MSS per RTT and is halved at a loss: **additive increase, multiplicative decrease**, a saw-tooth curve.

- If W is the window at a loss, the window varies between W/2 and W, so the **average throughput = 0.75 W/RTT**.
- With the loss rate L: average throughput = **1.22 MSS/(RTT √L)**.

:::note Example 6 (TCP throughput)
MSS = 1460 bytes and RTT = 100 ms. (a) A loss occurs whenever the window reaches 40 segments. Find the average throughput. (b) What throughput does a loss rate of 10^{−4} allow?
(a) 0.75 × 40 × 1460 × 8/0.1 = **3.5 Mbps**.
(b) 1.22 × 1460 × 8/(0.1 × 0.01) = **14.2 Mbps**.
:::

**Fairness.** If K connections share a line of the rate R, each should get R/K. AIMD moves two connections toward the equal share:

:::fig Additive increase and multiplicative decrease lead to equal shares
type: draw
size: 460 141.6
arrow 150 9.6 276 9.6 thin
arrow 150 9.6 150 135.6 thin
line 150 9.6 264 123.6 dash
line 150 119.6 260 9.6 red
arrow 228 23.6 238 33.6 navy
arrow 238 33.6 194 21.6 gold
arrow 194 21.6 222 49.6 navy
arrow 222 49.6 186 29.6 gold
arrow 186 29.6 214 57.6 navy
arrow 214 57.6 182 33.6 gold
arrow 182 33.6 210 61.6 navy
arrow 210 61.6 180 35.6 gold
text 280 7 "rate of connection 1" left italic size=6.6
text 144 127 "rate of connection 2" right italic size=6.6
text 268 119 "equal share" left size=6.6
text 144 113 "full use of the line (red)" right size=6.6
text 268 65 "blue: additive increase" left size=6.6
text 268 55 "gold: halved after a loss" left size=6.6
:::

The increase is parallel to the 45° line; the decrease goes half of the way to the origin. So after each cycle the difference between the two rates is halved. **Exceptions:** connections with a small RTT open their windows faster; UDP flows do not slow down; and an application can open several parallel TCP connections to get a larger share.

# 4.8 Practice (with answers)

:::panel
1. **What is the difference between TSAP and NSAP?** TSAP: port of a process. NSAP: network (IP) address of a host.
2. **Why does a connection need a three-way handshake?** To reject delayed duplicates of old requests.
3. **How long is the UDP header?** 8 bytes with four fields.
4. **What is the result of the receiver's checksum sum if there is no error?** FFFF (all 1s).
5. **Which mechanism does rdt 3.0 add?** A timer, for lost packets.
6. **A segment has seq = 3000 and 500 bytes of data. Which ack follows?** 3500.
7. **Which events tell TCP about a loss?** A timeout or three duplicate ACKs.
8. **cwnd = 24 and a timeout occurs. Give ssthresh and cwnd.** ssthresh = 12, cwnd = 1.
9. **What stops a fast sender from flooding a slow receiver?** The receive window (flow control).
10. **How does cwnd grow in congestion avoidance?** By 1 MSS per RTT.
:::

# Quick Revision

:::panel
- Primitives: LISTEN, CONNECT, SEND, RECEIVE, DISCONNECT. Sockets: SOCKET, BIND, LISTEN, ACCEPT, CONNECT, SEND, RECEIVE, CLOSE.
- Elements: addressing, establishment, release, error and flow control, multiplexing, crash recovery.
- Two-army problem: no perfect release, so timers are used.
- Simple protocol: seven states; credits for flow control.
- UDP: 8-byte header, ports, length, checksum (one's complement).
- rdt 1.0, 2.0 (ACK, NAK), 2.1 (sequence number), 2.2 (no NAK), 3.0 (timer).
- TCP: byte numbers, cumulative ACK, MSS, SYN, FIN.
- Timeout = EstimatedRTT + 4 DevRTT. Fast retransmit after 3 duplicate ACKs.
- Flow control: rwnd. Congestion control: cwnd.
- Slow start doubles, congestion avoidance adds 1, AIMD, fast recovery.
- Average throughput 0.75 W/RTT.
:::

# 4.9 Important Exam Questions

:::panel
1. Explain the transport service primitives and the Berkeley socket primitives.
2. Explain addressing in the transport layer (TSAP, NSAP, portmapper).
3. Explain connection establishment with the three-way handshake for normal operation and old duplicates.
4. Explain connection release and the two-army problem.
5. Explain error control, flow control, multiplexing and crash recovery in the transport layer.
6. Explain the simple transport protocol with its states and packets.
7. Explain the UDP segment structure. Compute a UDP checksum.
8. Explain rdt 1.0, rdt 2.0 and rdt 3.0 with state diagrams.
9. Explain the TCP segment structure with a diagram.
10. Explain RTT estimation, timeout and fast retransmit in TCP.
11. Explain flow control in TCP. What is the silly window syndrome?
12. Explain TCP connection management with the states of client and server.
13. Explain the causes and the costs of congestion with three scenarios.
14. Explain TCP congestion control: slow start, congestion avoidance, fast recovery.
15. Compare UDP and TCP. Explain the fairness of TCP.
:::
