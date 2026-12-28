---
code: BDS402
subject: Computer Networks and Security
scheme: VTU 2022 Scheme
module: 3
title: The Network Layer
syllabus: The Network Layer: network layer design issues, routing algorithms, congestion control algorithms, internetworking, the network layer in the Internet (IPv4 and IPv6), Quality of Service.
---

# 3.1 Network Layer Design Issues

The network layer carries packets from the source **all the way** to the destination, over many hops through intermediate routers. It is the lowest layer that deals with **end-to-end** transmission. It must know the topology of the network, choose good paths, avoid overloaded lines, and connect different networks.

## 3.1.1 Store-and-forward packet switching

A host sends a packet to the nearest router of its ISP. The packet is stored there until it has fully arrived and its checksum has been verified. Then it is forwarded to the next router, until it reaches the destination host.

## 3.1.2 Services provided to the transport layer

Goals of the design:

1. the services should be **independent of the router technology**;
2. the transport layer should not see the number, type and topology of the routers;
3. the network addresses should use a **uniform numbering plan**, even across LANs and WANs.

There were two views. The **Internet** community wanted a connectionless service: the network is unreliable, so the hosts do error control and flow control. The **telephone companies** wanted a reliable, connection-oriented service, with the quality of service as the main point.

## 3.1.3 Datagram networks and virtual-circuit networks

- **Connectionless service:** each packet, called a **datagram**, carries the full destination address and is routed independently. Every router has a table that gives the outgoing line for each destination. The algorithm that manages the tables is the **routing algorithm**. Example: IP.
- **Connection-oriented service:** a path, the **virtual circuit (VC)**, is set up before any data are sent. It is stored in the tables of the routers, and all packets follow it. Each packet carries only a short **connection identifier**. A router can replace the identifier on the way (**label switching**). Example: MPLS.

:::fig Routing within a datagram and a virtual-circuit network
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

| Issue | Datagram network | Virtual-circuit network |
|---|---|---|
| Circuit setup | Not needed | Required |
| Addressing | Full source and destination address in each packet | Short VC number |
| State information | Routers hold no state about connections | Table space for each VC |
| Routing | Each packet is routed independently | Route is chosen at setup |
| Effect of a router failure | Only packets in that router are lost | All VCs through it are terminated |
| Quality of service, congestion control | Difficult | Easy, if resources can be reserved in advance |

# 3.2 Routing Algorithms

The **routing algorithm** decides on which output line an incoming packet should be sent. **Forwarding** is the simple lookup in the table for each packet; **routing** fills in and updates the tables.

Desirable properties: correctness, simplicity, **robustness** (it must survive failures), **stability**, **fairness** and **efficiency**.

- **Nonadaptive (static) algorithms:** the routes are computed in advance, offline.
- **Adaptive (dynamic) algorithms:** the routes change with the topology and sometimes with the traffic.

**The optimality principle.** If the router J is on the optimal path from I to K, then the optimal path from J to K is on the same route. As a result, the optimal routes from all sources to one destination form a tree, the **sink tree**. It has no loops.

## 3.2.1 Shortest path algorithm

The network is drawn as a graph: nodes are routers and edges are lines. The cost of a line can be the number of hops, the distance, the bandwidth, the mean delay, and so on.

:::fig The example network with the cost of each line, and the sink tree of router A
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

**Dijkstra's algorithm:**

1. Label every node with its best known distance from the source: 0 for the source, infinity for the others. All labels are **tentative**.
2. Make the tentative node with the **smallest label permanent**. It is the working node.
3. For each neighbour of the working node: if (label of the working node + cost of the line) is smaller than its label, write the new label and the working node, so that the path can be found later.
4. Repeat the steps 2 and 3 until the destination is permanent.

:::note Example 1 (Dijkstra by hand)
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

**Python program: Dijkstra's algorithm**

```
LINKS = [("A", "B", 2), ("A", "C", 5), ("B", "C", 2), ("B", "D", 7),
         ("C", "E", 3), ("D", "E", 1), ("D", "F", 4), ("E", "F", 7)]
graph = {}
for a, b, cost in LINKS:
    graph.setdefault(a, {})[b] = cost
    graph.setdefault(b, {})[a] = cost

def dijkstra(source):
    dist, prev, permanent = {source: 0}, {}, []
    while len(permanent) < len(graph):
        node = min((n for n in dist if n not in permanent), key=dist.get)
        permanent.append(node)               # the smallest label becomes permanent
        for n, cost in graph[node].items():
            if n not in dist or dist[node] + cost < dist[n]:
                dist[n], prev[n] = dist[node] + cost, node
        print("permanent", node, " labels:",
              "  ".join(f"{n}({dist[n]},{prev.get(n, '-')})" for n in sorted(dist)))
    return dist, prev

dist, prev = dijkstra("A")
path, node = ["F"], "F"
while node != "A":
    node = prev[node]; path.append(node)
print("path to F:", " - ".join(reversed(path)), " length", dist["F"])
```

**Output:**

```
permanent A  labels: A(0,-)  B(2,A)  C(5,A)
permanent B  labels: A(0,-)  B(2,A)  C(4,B)  D(9,B)
permanent C  labels: A(0,-)  B(2,A)  C(4,B)  D(9,B)  E(7,C)
permanent E  labels: A(0,-)  B(2,A)  C(4,B)  D(8,E)  E(7,C)  F(14,E)
permanent D  labels: A(0,-)  B(2,A)  C(4,B)  D(8,E)  E(7,C)  F(12,D)
permanent F  labels: A(0,-)  B(2,A)  C(4,B)  D(8,E)  E(7,C)  F(12,D)
path to F: A - B - C - E - D - F  length 12
```

## 3.2.2 Flooding

Every incoming packet is sent out on **every line except the one on which it came**. It generates a very large number of duplicates. They are limited in two ways:

- a **hop counter** in the header is reduced by 1 at each hop; at zero the packet is discarded;
- the source router puts a **sequence number** in each packet, and every router keeps a list of the packets it has already seen.

Flooding always finds the shortest path, because it tries all paths in parallel. It is very robust. Uses: broadcasting, military networks, wireless networks, and the distribution of link state packets.

## 3.2.3 Distance vector routing

It is also called the distributed **Bellman-Ford** algorithm. It was the original ARPANET algorithm and was used in the Internet under the name **RIP**.

- Each router has a table (a **vector**) with the best known distance to every destination and the line to use.
- Each router knows the distance to its neighbours.
- At regular intervals each router sends its vector to all its neighbours.
- If the neighbour X says that it can reach the router i in X_{i}, and the cost to X is m, then i can be reached through X in **X_{i} + m**. The router takes the **minimum** over all its neighbours. The old table is not used in the calculation.

:::note Example 2 (distance vector by hand)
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

**Python program: distance vector routing tables**

```
LINKS = [("A", "B", 2), ("A", "C", 5), ("B", "C", 2), ("B", "D", 7),
         ("C", "E", 3), ("D", "E", 1), ("D", "F", 4), ("E", "F", 7)]
nodes = sorted({n for link in LINKS for n in link[:2]})
cost = {n: {} for n in nodes}
for a, b, c in LINKS: cost[a][b] = cost[b][a] = c

INF = 999
table = {n: {d: (0, "-") if d == n else (INF, "?") for d in nodes} for n in nodes}
rounds, changed = 0, True
while changed:                               # one exchange of all the vectors
    old, changed = {n: dict(table[n]) for n in nodes}, False
    for n in nodes:
        for d in nodes:
            if d == n: continue
            best = min((cost[n][m] + old[m][d][0], m) for m in cost[n])
            if best[0] < INF and best != old[n][d]:
                table[n][d], changed = best, True
    rounds += changed

print("stable after", rounds, "exchanges")
for n in nodes:
    print("Router", n + ":", "  ".join(f"{d}={table[n][d][0]} via {table[n][d][1]}"
                                       for d in nodes if d != n))
```

**Output:**

```
stable after 5 exchanges
Router A: B=2 via B  C=4 via B  D=8 via B  E=7 via B  F=12 via B
Router B: A=2 via A  C=2 via C  D=6 via C  E=5 via C  F=10 via C
Router C: A=4 via B  B=2 via B  D=4 via E  E=3 via E  F=8 via E
Router D: A=8 via E  B=6 via E  C=4 via E  E=1 via E  F=4 via F
Router E: A=7 via C  B=5 via C  C=3 via C  D=1 via D  F=5 via D
Router F: A=12 via D  B=10 via D  C=8 via D  D=4 via D  E=5 via D
```

**The count-to-infinity problem.** Distance vector routing reacts rapidly to good news but slowly to bad news. In the figure, all the lines have the cost 1.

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

- (a) A comes up. The news travels one hop in each exchange.
- (b) A goes down. B hears nothing from A, but C says "I have a path of length 2". B does not know that this path goes through B itself, so it sets its distance to 3. Then C sets 4, and so on. All the routers count slowly up to infinity.
- So **infinity** is set to a small number, for example 16 in RIP. **Split horizon** (do not report a route to the neighbour from which it was learned) helps in simple cases, but not in all topologies.

## 3.2.4 Link state routing

It replaced distance vector routing in the ARPANET in 1979. The protocols **OSPF** and **IS-IS** use it. Each router does five things:

1. **Learning about the neighbours.** It sends a HELLO packet on each line; the router at the other end replies with its unique name.
2. **Setting the line costs.** Often the cost is inversely proportional to the bandwidth. The delay can be measured with an ECHO packet: round-trip time divided by 2.
3. **Building the link state packet.** It contains the identity of the sender, a sequence number, an age, and the list of the neighbours with their costs.
4. **Distributing the packet** to all other routers by **flooding**.
5. **Computing the new routes.** Each router now knows the complete graph and runs Dijkstra's algorithm.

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

**Making the flooding reliable:**

- A packet with a new sequence number is forwarded on all other lines. A duplicate, or a packet with a **lower** number, is discarded.
- **32-bit** sequence numbers do not wrap around in practice (at one packet per second it would take 136 years).
- The **age** is reduced by 1 every second. At zero the information is discarded. So old information cannot survive, even if a router has crashed or a number was damaged.
- Link state packets are acknowledged.

| Point | Distance vector | Link state |
|---|---|---|
| Information sent | The whole table (distances to all) | The state of its own lines only |
| Sent to | Neighbours only | All routers, by flooding |
| Knowledge | No picture of the topology | The complete topology |
| Algorithm | Bellman-Ford | Dijkstra |
| Convergence | Slow, count to infinity | Fast |
| Memory and computation | Little | More |
| Example | RIP | OSPF, IS-IS |

## 3.2.5 Hierarchical routing

The routing tables grow with the network. So the routers are divided into **regions**. A router knows all the details of its own region, but nothing about the inside of the other regions.

:::fig Hierarchical routing: one entry for each other region
type: draw
size: 460 129.4
poly 135 98 134.6 100.4 133.6 102.8 131.8 105.1 129.4 107.4 126.3 109.5 122.6 111.5 118.3 113.4 113.5 115.1 108.2 116.6 102.5 117.9 96.4 119 90.1 119.9 83.5 120.5 76.8 120.9 70 121 63.2 120.9 56.5 120.5 49.9 119.9 43.6 119 37.5 117.9 31.8 116.6 26.5 115.1 21.7 113.4 17.4 111.5 13.7 109.5 10.6 107.4 8.2 105.1 6.4 102.8 5.4 100.4 5 98 5.4 95.6 6.4 93.2 8.2 90.9 10.6 88.6 13.7 86.5 17.4 84.5 21.7 82.6 26.5 80.9 31.8 79.4 37.5 78.1 43.6 77 49.9 76.1 56.5 75.5 63.2 75.1 70 75 76.8 75.1 83.5 75.5 90.1 76.1 96.4 77 102.5 78.1 108.2 79.4 113.5 80.9 118.3 82.6 122.6 84.5 126.3 86.5 129.4 88.6 131.8 90.9 133.6 93.2 134.6 95.6 thin fill=grey
text 70 112.4 "region 1" center italic size=6.4
poly 295 98 294.6 100.4 293.6 102.8 291.8 105.1 289.4 107.4 286.3 109.5 282.6 111.5 278.3 113.4 273.5 115.1 268.2 116.6 262.5 117.9 256.4 119 250.1 119.9 243.5 120.5 236.8 120.9 230 121 223.2 120.9 216.5 120.5 209.9 119.9 203.6 119 197.5 117.9 191.8 116.6 186.5 115.1 181.7 113.4 177.4 111.5 173.7 109.5 170.6 107.4 168.2 105.1 166.4 102.8 165.4 100.4 165 98 165.4 95.6 166.4 93.2 168.2 90.9 170.6 88.6 173.7 86.5 177.4 84.5 181.7 82.6 186.5 80.9 191.8 79.4 197.5 78.1 203.6 77 209.9 76.1 216.5 75.5 223.2 75.1 230 75 236.8 75.1 243.5 75.5 250.1 76.1 256.4 77 262.5 78.1 268.2 79.4 273.5 80.9 278.3 82.6 282.6 84.5 286.3 86.5 289.4 88.6 291.8 90.9 293.6 93.2 294.6 95.6 thin fill=grey
text 230 112.4 "region 2" center italic size=6.4
poly 215 30 214.6 32.4 213.6 34.8 211.8 37.1 209.4 39.4 206.3 41.5 202.6 43.5 198.3 45.4 193.5 47.1 188.2 48.6 182.5 49.9 176.4 51 170.1 51.9 163.5 52.5 156.8 52.9 150 53 143.2 52.9 136.5 52.5 129.9 51.9 123.6 51 117.5 49.9 111.8 48.6 106.5 47.1 101.7 45.4 97.4 43.5 93.7 41.5 90.6 39.4 88.2 37.1 86.4 34.8 85.4 32.4 85 30 85.4 27.6 86.4 25.2 88.2 22.9 90.6 20.6 93.7 18.5 97.4 16.5 101.7 14.6 106.5 12.9 111.8 11.4 117.5 10.1 123.6 9 129.9 8.1 136.5 7.5 143.2 7.1 150 7 156.8 7.1 163.5 7.5 170.1 8.1 176.4 9 182.5 10.1 188.2 11.4 193.5 12.9 198.3 14.6 202.6 16.5 206.3 18.5 209.4 20.6 211.8 22.9 213.6 25.2 214.6 27.6 thin fill=grey
text 150 44.4 "region 3" center italic size=6.4
line 32 93 70 89 navy
line 70 89 108 93 navy
line 192 93 230 89 navy
line 230 89 268 93 navy
line 112 25 150 21 navy
line 150 21 188 25 navy
line 108 93 192 93 navy
line 70 89 112 25 navy
line 230 89 188 25 navy
circle 32 93 9 thin fill=cream
text 32 90.4 "1A" center bold size=6.2
circle 70 89 9 thin fill=cream
text 70 86.4 "1B" center bold size=6.2
circle 108 93 9 thin fill=cream
text 108 90.4 "1C" center bold size=6.2
circle 192 93 9 thin fill=cream
text 192 90.4 "2A" center bold size=6.2
circle 230 89 9 thin fill=cream
text 230 86.4 "2B" center bold size=6.2
circle 268 93 9 thin fill=cream
text 268 90.4 "2C" center bold size=6.2
circle 112 25 9 thin fill=cream
text 112 22.4 "3A" center bold size=6.2
circle 150 21 9 thin fill=cream
text 150 18.4 "3B" center bold size=6.2
circle 188 25 9 thin fill=cream
text 188 22.4 "3C" center bold size=6.2
text 392 117.4 "table of 1A" center bold size=7.2
poly 338 98.5 386 98.5 386 113.5 338 113.5 thin fill=cream
text 362 103.6 "dest." center bold size=6.6
poly 386 98.5 416 98.5 416 113.5 386 113.5 thin fill=cream
text 401 103.6 "line" center bold size=6.6
poly 416 98.5 446 98.5 446 113.5 416 113.5 thin fill=cream
text 431 103.6 "hops" center bold size=6.6
poly 338 83.5 386 83.5 386 98.5 338 98.5 thin fill=white
text 362 88.6 "1A" center size=6.6
poly 386 83.5 416 83.5 416 98.5 386 98.5 thin fill=white
text 401 88.6 "-" center size=6.6
poly 416 83.5 446 83.5 446 98.5 416 98.5 thin fill=white
text 431 88.6 "-" center size=6.6
poly 338 68.5 386 68.5 386 83.5 338 83.5 thin fill=white
text 362 73.6 "1B" center size=6.6
poly 386 68.5 416 68.5 416 83.5 386 83.5 thin fill=white
text 401 73.6 "1B" center size=6.6
poly 416 68.5 446 68.5 446 83.5 416 83.5 thin fill=white
text 431 73.6 "1" center size=6.6
poly 338 53.5 386 53.5 386 68.5 338 68.5 thin fill=white
text 362 58.6 "1C" center size=6.6
poly 386 53.5 416 53.5 416 68.5 386 68.5 thin fill=white
text 401 58.6 "1B" center size=6.6
poly 416 53.5 446 53.5 446 68.5 416 68.5 thin fill=white
text 431 58.6 "2" center size=6.6
poly 338 38.5 386 38.5 386 53.5 338 53.5 thin fill=green
text 362 43.6 "region 2" center size=6.6
poly 386 38.5 416 38.5 416 53.5 386 53.5 thin fill=green
text 401 43.6 "1B" center size=6.6
poly 416 38.5 446 38.5 446 53.5 416 53.5 thin fill=green
text 431 43.6 "3" center size=6.6
poly 338 23.5 386 23.5 386 38.5 338 38.5 thin fill=green
text 362 28.6 "region 3" center size=6.6
poly 386 23.5 416 23.5 416 38.5 386 38.5 thin fill=green
text 401 28.6 "1B" center size=6.6
poly 416 23.5 446 23.5 446 38.5 416 38.5 thin fill=green
text 431 28.6 "2" center size=6.6
:::

The price is that some paths can be longer than necessary: all the packets for a region leave on the same line, even if another way would be shorter for some of its routers.

:::note Example 3 (size of the tables)
A network has 900 routers. How many entries does a table have (a) without hierarchy, (b) with 30 regions of 30 routers, (c) with 10 clusters of 9 regions of 10 routers?
(a) **900**. (b) 30 local + 29 other regions = **59**. (c) 10 local + 8 other regions + 9 other clusters = **27**.
For N routers the best number of levels is ln N, with e ln N entries per router.
:::

## 3.2.6 Broadcast, multicast and anycast routing

**Broadcast routing** sends a packet to all destinations. Methods:

- a separate packet to each destination: wastes bandwidth, and the source needs a complete list;
- **multidestination routing:** the packet has a list of the destinations; a router makes a copy for each output line that is needed;
- **flooding** with sequence numbers;
- **reverse path forwarding:** a router checks if the broadcast packet came on the line that is normally used to send packets **to the source**. If so, it is probably the first copy and is forwarded on all other lines. If not, it is discarded;
- a **spanning tree:** the packet is sent on all the lines of the tree. The number of packets is the minimum, but every router must know the tree.

:::fig Broadcasting from router A (red copies are discarded)
type: draw
size: 460 131.6
line 32.2 80.1 66.6 109.1 red
line 32.2 67.1 66.6 38.1 cons
line 74.2 105.6 74.2 41.6 red
line 84.2 115.6 138.6 115.6 cons
line 84.2 31.6 138.6 31.6 red
line 148.6 105.6 148.6 41.6 red
line 156.2 109.1 190.6 80.1 red
line 156.2 38.1 190.6 67.1 cons
circle 24.6 73.6 10 thin fill=pink
text 24.6 71 "A" center bold size=7.4
circle 74.2 115.6 10 thin fill=cream
text 74.2 113 "B" center bold size=7.4
circle 74.2 31.6 10 thin fill=cream
text 74.2 29 "C" center bold size=7.4
circle 148.6 115.6 10 thin fill=cream
text 148.6 113 "D" center bold size=7.4
circle 148.6 31.6 10 thin fill=cream
text 148.6 29 "E" center bold size=7.4
circle 198.2 73.6 10 thin fill=cream
text 198.2 71 "F" center bold size=7.4
text 112 7 "(a) spanning tree of A: 5 packets" center bold size=6.8
arrow 276.2 80.1 310.6 109.1 navy
arrow 318.2 105.6 318.2 41.6 navy
arrow 328.2 31.6 382.6 31.6 navy
arrow 392.6 41.6 392.6 105.6 navy
arrow 400.2 109.1 434.6 80.1 navy
arrow 276.2 67.1 310.6 38.1 red
arrow 310.6 38.1 276.2 67.1 red
arrow 328.2 115.6 382.6 115.6 red
arrow 382.6 115.6 328.2 115.6 red
arrow 400.2 38.1 434.6 67.1 red
arrow 434.6 67.1 400.2 38.1 red
circle 268.6 73.6 10 thin fill=pink
text 268.6 71 "A" center bold size=7.4
circle 318.2 115.6 10 thin fill=cream
text 318.2 113 "B" center bold size=7.4
circle 318.2 31.6 10 thin fill=cream
text 318.2 29 "C" center bold size=7.4
circle 392.6 115.6 10 thin fill=cream
text 392.6 113 "D" center bold size=7.4
circle 392.6 31.6 10 thin fill=cream
text 392.6 29 "E" center bold size=7.4
circle 442.2 73.6 10 thin fill=cream
text 442.2 71 "F" center bold size=7.4
text 356 7 "(b) reverse path forwarding: 11 packets" center bold size=6.8
:::

**Multicast routing** sends a message to a well-defined **group**. The spanning tree is **pruned**: the lines that do not lead to members are removed. With distance vector routing, a router without members answers with a PRUNE message (DVMRP); with link state routing the tree is computed by each router (MOSPF). A **core-based tree** uses one tree for the whole group, with a common root (PIM).

**Anycast routing** delivers a packet to the **nearest** member of a group. All members have the same address. It is used for DNS servers. The ordinary distance vector and link state algorithms work without any change.

## 3.2.7 Routing for mobile hosts and ad hoc networks

A **mobile host** has a permanent **home address** at its home location. When it is at a foreign network:

1. It gets a local **care-of address** and tells it to a **home agent** at its home location (registration).
2. Packets for the home address are caught by the home agent. It puts each packet into a new packet to the care-of address (**encapsulation**, a **tunnel**).
3. The mobile host replies directly to the sender. So the route is a triangle (**triangle routing**).
4. The sender can also learn the care-of address and then send directly.

:::fig Packet routing for a mobile host
type: draw
size: 460 96
poly 18 50 102 50 102 76 18 76 thin fill=blue
text 60 64.8 "correspondent" center bold size=7
text 60 56.2 "(sender)" center bold size=7
poly 188 64 272 64 272 90 188 90 thin fill=cream
text 230 78.8 "home agent" center bold size=7
text 230 70.2 "at home LAN" center bold size=7
poly 358 24 442 24 442 50 358 50 thin fill=green
text 400 38.8 "mobile host" center bold size=7
text 400 30.2 "at foreign LAN" center bold size=7
arrow 102.5 68 187.5 76 navy
text 140 77.4 "1 packet" center size=6.6
arrow 272.5 73 357.5 46 red
text 330 67.4 "2 tunnel" center size=6.6
arrow 357.5 33 102.5 56 navy
text 230 32.4 "3 reply goes directly" center size=6.6
pline 60 49.5 60 7 400 7 navy
arrow 400 7 400 23.5 navy
text 230 11.4 "4 later packets can go to the care-of address" center size=6.6
:::

In an **ad hoc network (MANET)** the routers themselves are mobile. **AODV** (Ad hoc On-demand Distance Vector) finds a route only when it is needed: a ROUTE REQUEST is flooded, and a ROUTE REPLY comes back on the reverse path. Sequence numbers prevent the use of old routes.

# 3.3 Congestion Control Algorithms

Too many packets in a part of the network cause delay and loss. This is **congestion**. The useful throughput is called **goodput**. If the senders repeat the delayed packets, a **congestion collapse** can occur: the lines are full, but little useful work is done.

:::fig With too much traffic the performance drops sharply
type: draw
size: 460 137
arrow 60 9.6 372 9.6 thin
arrow 60 9.6 60 125.6 thin
pline 60.0 9.6 254.4 103.2 360.0 103.2 cons
pline 60.0 9.6 63.8 11.4 67.5 13.2 71.2 15 75.0 16.8 78.8 18.6 82.5 20.4 86.2 22.2 90.0 24 93.8 25.8 97.5 27.7 101.2 29.5 105.0 31.3 108.8 33.1 112.5 34.9 116.2 36.7 120.0 38.5 123.8 40.3 127.5 42.1 131.2 43.9 135.0 45.7 138.8 47.5 142.5 49.3 146.2 51.1 150.0 52.9 153.8 54.7 157.5 56.5 161.2 58.4 165.0 60.2 168.8 62 172.5 63.8 176.2 65.6 180.0 67.4 183.8 69.2 187.5 71 191.2 72.8 195.0 74.6 198.8 76.4 202.5 78.2 206.2 80 210.0 81.8 213.8 83.1 217.5 84.4 221.2 85.5 225.0 86.6 228.8 87.6 232.5 88.6 236.2 89.4 240.0 90.2 243.8 91 247.5 91.7 251.2 92.3 255.0 92.9 258.8 93.4 262.5 93.9 266.2 94.4 270.0 94.9 273.8 95.3 277.5 95.6 281.2 96 285.0 96.3 288.8 96.6 292.5 96.9 296.2 97.2 300.0 97.4 303.8 97.6 307.5 97.8 311.2 98 315.0 98.2 318.8 98.4 322.5 98.5 326.2 98.7 330.0 98.8 333.8 98.9 337.5 99 341.2 99.1 345.0 99.2 348.8 99.3 352.5 99.4 356.2 99.5 360.0 99.6 navy
pline 60.0 9.6 63.8 11.4 67.5 13.2 71.2 15 75.0 16.8 78.8 18.6 82.5 20.4 86.2 22.2 90.0 24 93.8 25.8 97.5 27.7 101.2 29.5 105.0 31.3 108.8 33.1 112.5 34.9 116.2 36.7 120.0 38.5 123.8 40.3 127.5 42.1 131.2 43.9 135.0 45.7 138.8 47.5 142.5 49.3 146.2 51.1 150.0 52.9 153.8 54.7 157.5 56.5 161.2 58.4 165.0 60.2 168.8 62 172.5 63.8 176.2 65.6 180.0 67.4 183.8 69.2 187.5 71 191.2 72.8 195.0 74.6 198.8 76.4 202.5 78.2 206.2 80 210.0 81.8 213.8 83.1 217.5 84.4 221.2 85.5 225.0 86.6 228.8 87.6 232.5 88.6 236.2 89.4 240.0 90.2 244.0 88.5 248.0 85.5 252.0 81.8 256.0 77.7 260.0 73.3 264.0 68.9 268.0 64.5 272.0 60.2 276.0 56 280.0 52.1 284.0 48.5 288.0 45.1 292.0 41.9 296.0 39.1 300.0 36.5 304.0 34.2 308.0 32.2 312.0 30.3 316.0 28.7 320.0 27.3 324.0 26.1 328.0 25 332.0 24.1 336.0 23.3 340.0 22.7 344.0 22.1 348.0 21.6 352.0 21.2 356.0 20.9 360.0 20.6 red
text 376 7 "offered load" left italic size=6.8
text 64 125 "goodput (packets/s delivered)" left italic size=6.8
text 366 100.6 "capacity" left size=6.8
text 366 87.1 "desirable" left bold size=6.8
text 366 21.6 "congestion collapse" left bold size=6.8
:::

**Congestion control and flow control are different.** Congestion control is a **global** issue: can the network carry the offered traffic? Flow control is between **one sender and one receiver**: a fast sender must not swamp a slow receiver.

## 3.3.1 Approaches to congestion control

Congestion means that the load is greater than the resources. So either the resources are increased or the load is decreased.

:::fig Time scales of the approaches to congestion control
type: draw
size: 460 71.6
poly 12 37.6 92 37.6 92 65.6 12 65.6 thin fill=green
text 52 53.4 "network" center bold size=7
text 52 44.8 "provisioning" center bold size=7
text 52 27 "months" center size=6.8
poly 101 37.6 181 37.6 181 65.6 101 65.6 thin fill=blue
text 141 53.4 "traffic-aware" center bold size=7
text 141 44.8 "routing" center bold size=7
text 141 27 "hours" center size=6.8
poly 190 37.6 270 37.6 270 65.6 190 65.6 thin fill=cream
text 230 53.4 "admission" center bold size=7
text 230 44.8 "control" center bold size=7
text 230 27 "minutes" center size=6.8
poly 279 37.6 359 37.6 359 65.6 279 65.6 thin fill=lav
text 319 53.4 "traffic" center bold size=7
text 319 44.8 "throttling" center bold size=7
text 319 27 "round trips" center size=6.8
poly 368 37.6 448 37.6 448 65.6 368 65.6 thin fill=pink
text 408 53.4 "load" center bold size=7
text 408 44.8 "shedding" center bold size=7
text 408 27 "at once" center size=6.8
arrow 14 17.6 446 17.6 thin
text 14 7 "slower, preventive" left italic size=6.6
text 446 7 "faster, reactive" right italic size=6.6
:::

1. **Network provisioning:** build a network that fits the traffic; upgrade the lines and routers that are often heavily used.
2. **Traffic-aware routing:** the cost of a line depends on its load or queueing delay, so that hot spots are avoided. Danger: **oscillation**, when all the traffic moves from one line to another and back. Remedies are multipath routing and slow changes (traffic engineering).
3. **Admission control:** in virtual-circuit networks no new circuit is set up if it would congest the network. The traffic is described by its rate and burst size (leaky bucket or token bucket).
4. **Traffic throttling:** the network tells the senders to slow down.
5. **Load shedding:** the routers discard packets.

## 3.3.2 Traffic throttling

A router watches the **queueing delay**. A good estimate d is an exponentially weighted moving average (EWMA) of the samples s of the queue length:

**d_{new} = α d_{old} + (1 − α) s**

When d is over a threshold, the router gives feedback:

- **Choke packet:** the router sends a packet back to the source, with the address from the packet it has found. The source must reduce its traffic, for example by 50%. (ICMP Source Quench was an early example.)
- **Explicit congestion notification (ECN):** the router sets a mark in the header of the forwarded packet. The destination notes it and tells the sender in its next reply. Two bits of the IP header are used.
- **Hop-by-hop backpressure:** at long distances and high speeds a choke packet arrives too late. So it takes effect at **every hop** on the way: each router reduces the flow at once. This gives quick relief but needs more buffers upstream.

:::note Example 4 (EWMA)
The estimate of the queue length is 10 packets and α = 0.8. The next samples are 30 and 40. Find the estimate after each sample.
0.8 × 10 + 0.2 × 30 = **14**. Then 0.8 × 14 + 0.2 × 40 = **19.2 packets**. A short burst changes the estimate only slowly.
:::

## 3.3.3 Load shedding

If nothing else helps, the routers throw packets away. Which packets?

- For a file transfer an **old** packet is worth more than a new one (the policy called **wine**).
- For real-time media a **new** packet is worth more than an old one (the policy called **milk**).
- The senders can mark less important packets, for example the difference frames of a video.

**Random early detection (RED).** The router discards packets **before** the queue is full. When the average queue length exceeds a threshold, a small fraction of the packets is dropped **at random**. The senders that send most are most likely to lose a packet. TCP takes the loss as a sign of congestion and slows down. If ECN is available, the packets are marked instead of dropped.

# 3.4 Quality of Service

A stream of packets from a source to a destination is a **flow**. Its needs are described by four parameters: **bandwidth, delay, jitter** and **loss**. Together they determine the **quality of service (QoS)**.

| Application | Bandwidth | Delay | Jitter | Loss |
|---|---|---|---|---|
| Email | Low | Low | Low | Medium |
| File sharing | High | Low | Low | Medium |
| Web access | Medium | Medium | Low | Medium |
| Remote login | Low | Medium | Medium | Medium |
| Telephone over IP | Low | High | High | Low |
| Videoconferencing | High | High | High | Low |

The table shows how **strict** the needs are. **Jitter** is the variation in the packet arrival times. It can be removed with a **buffer** at the receiver, at the cost of more delay.

Techniques for a good quality of service: overprovisioning, buffering, **traffic shaping**, **packet scheduling**, **resource reservation** and **admission control**.

## 3.4.1 Traffic shaping: leaky bucket and token bucket

Traffic is bursty. **Traffic shaping** regulates the average rate and the burstiness of a flow. The customer and the provider agree on a pattern, the **service level agreement (SLA)**. Checking the flow is **traffic policing**.

:::fig Leaky bucket and token bucket
type: draw
size: 460 129.6
line 68 95.6 68 51.6 thick
line 112 95.6 112 51.6 thick
line 68 51.6 86 51.6 thick
line 94 51.6 112 51.6 thick
poly 68.7 52.3 111.3 52.3 111.3 76.3 68.7 76.3 thin fill=blue
arrow 90 123.6 90 99.6 navy
text 96 113 "packets (irregular)" left size=6.6
arrow 90 50.6 90 25.6 red
text 96 34 "constant rate R" left size=6.6
text 120 65 "bucket (queue) of size B;" left size=6.4
text 120 56 "a full bucket drops packets" left size=6.4
text 110 7 "(a) leaky bucket" center bold size=7.2
line 308 95.6 308 51.6 thick
line 352 95.6 352 51.6 thick
line 308 51.6 326 51.6 thick
line 334 51.6 352 51.6 thick
poly 308.7 52.3 351.3 52.3 351.3 76.3 308.7 76.3 thin fill=blue
arrow 330 123.6 330 99.6 navy
text 336 113 "tokens at the rate R" left size=6.6
arrow 330 50.6 330 25.6 red
poly 248 30.1 288 30.1 288 45.1 248 45.1 thin fill=cream
text 268 35.2 "packets" center size=6.6
arrow 289 37.6 327 37.6 navy
text 336 34 "bursts up to B" left size=6.6
text 360 65 "bucket holds at most" left size=6.4
text 360 56 "B tokens" left size=6.4
text 340 7 "(b) token bucket" center bold size=7.2
:::

- **Leaky bucket:** the packets enter a finite queue; they leave at a **constant rate** R. If the bucket is full, new packets are lost. The output is smooth, whatever the input.
- **Token bucket:** tokens arrive at the rate R up to the size B. A packet can be sent only if there are enough tokens, which it uses up. Saved tokens allow **bursts** up to B. When the bucket is empty, packets wait but are not lost.

With the maximum output rate M, a burst of the length S sends B + RS bytes = MS bytes, so

**S = B/(M − R)**

:::note Example 5 (token bucket)
A computer has 4 MB to send. Its line can carry 10 MB/s. The token bucket has a size of 1 MB (full at the start) and the rate 2 MB/s. How long does the burst last, and when is everything sent?
S = 1/(10 − 2) = **0.125 s**. In this time 1.25 MB are sent. The rest, 2.75 MB, goes at 2 MB/s in 1.375 s. Total: **1.5 s**.
:::

**Python program: token bucket** (simulated in steps of 1 ms)

```
def token_bucket(burst, B, R, M, step=0.001):   # MB, MB/s, s
    tokens, left, t, log = B, burst, 0.0, []
    while left > 1e-9:
        tokens = min(B, tokens + R * step)
        out = min(left, M * step, tokens)
        tokens -= out; left -= out; t += step
        log.append(out / step)
    return t, log

t, log = token_bucket(burst=4, B=1, R=2, M=10)
fast = sum(1 for r in log if r > 9.9) / 1000
print(f"at 10 MB/s for {fast:.3f} s, then at {log[-10]:.1f} MB/s; total {t:.2f} s")
print("formula: S = B / (M - R) =", 1 / (10 - 2), "s")
```

**Output:**

```
at 10 MB/s for 0.124 s, then at 2.0 MB/s; total 1.50 s
formula: S = B / (M - R) = 0.125 s
```

## 3.4.2 Packet scheduling

The scheduling algorithm decides which packet is sent next and which buffer is used.

- **FIFO (first in, first out):** simple, but an aggressive flow takes most of the capacity. New packets are dropped when the queue is full (**tail drop**).
- **Fair queueing:** one queue for each flow, served in **round robin**. To be fair with packets of different lengths, a byte-by-byte round robin is simulated: the **finish time** of each packet is calculated, and the packets are sent in the order of these times.
- **Weighted fair queueing (WFQ):** a flow with the weight W gets W bytes per round:

**F_{i} = max(A_{i}, F_{i−1}) + L_{i}/W**

(A arrival time, F finish time, L length of the packet.)

- **Priority scheduling:** packets of high priority are always sent first; low priorities can starve.

:::note Example 6 (weighted fair queueing)
All these packets wait at time 0. In what order are they sent? Flow A (weight 1): 8 bytes. Flow B (weight 1): 3 and 4 bytes. Flow C (weight 2): 10 and 14 bytes.
A1: 8. B1: 3; B2: 3 + 4 = 7. C1: 10/2 = 5; C2: 5 + 14/2 = 12.
Order of the finish times: **B1 (3), C1 (5), B2 (7), A1 (8), C2 (12)**.
:::

## 3.4.3 Integrated services and differentiated services

**Integrated services (flow-based).** Resources (bandwidth, buffer space, CPU cycles) are reserved for each flow along the route. The protocol is **RSVP** (Resource reSerVation Protocol). It works with multicast trees: the **receivers** send reservation messages up the tree toward the sender, and each router reserves the bandwidth or reports a failure. Reservations for the same source are merged.

**Differentiated services (class-based).** The packets are divided into classes; the class is written in the **Differentiated services** field of the header. No setup and no state per flow are needed, so it scales well.

- **Expedited forwarding:** two classes, regular and expedited. The expedited packets see an almost empty network. Used for voice.
- **Assured forwarding:** four priority classes with three discard classes each, so 12 kinds of service.

# 3.5 Internetworking

An **internet** is formed when two or more networks are connected. The networks differ in many ways: the service (connectionless or connection-oriented), the addressing, broadcasting, the maximum **packet size**, ordering, quality of service, reliability, security and accounting.

**How networks can be connected:** there are two ways. A device can **translate** between two protocols (this rarely works completely), or a **common layer** is placed on top of all the different networks. The second way is **IP**. A router extracts the packet from one frame and puts it into a frame of the next network. A **bridge or switch** transports the entire frame on the basis of its MAC address.

## 3.5.1 Tunneling

If the source and the destination have the same type of network, but there is a different network in between, the packet is carried as the **payload** of a packet of the middle network. Tunnels are used to carry IPv6 over IPv4 and in **virtual private networks (VPN)**.

:::fig Tunneling an IPv6 packet through an IPv4 network
type: draw
size: 460 96
poly 118 62 117.7 64.6 116.9 67.2 115.5 69.7 113.5 72.2 111 74.5 108.1 76.7 104.6 78.7 100.8 80.6 96.6 82.2 92 83.7 87.2 84.8 82.1 85.8 76.8 86.5 71.4 86.9 66 87 60.6 86.9 55.2 86.5 49.9 85.8 44.8 84.8 40 83.7 35.4 82.2 31.2 80.6 27.4 78.7 23.9 76.7 21 74.5 18.5 72.2 16.5 69.7 15.1 67.2 14.3 64.6 14 62 14.3 59.4 15.1 56.8 16.5 54.3 18.5 51.8 21 49.5 23.9 47.3 27.4 45.3 31.2 43.4 35.4 41.8 40 40.3 44.8 39.2 49.9 38.2 55.2 37.5 60.6 37.1 66 37 71.4 37.1 76.8 37.5 82.1 38.2 87.2 39.2 92 40.3 96.6 41.8 100.8 43.4 104.6 45.3 108.1 47.3 111 49.5 113.5 51.8 115.5 54.3 116.9 56.8 117.7 59.4 thin fill=blue
text 60 71.9 "IPv6 network" center bold size=6.8
text 60 63.3 "Mysuru" center bold size=6.8
poly 446 62 445.7 64.6 444.9 67.2 443.5 69.7 441.5 72.2 439 74.5 436.1 76.7 432.6 78.7 428.8 80.6 424.6 82.2 420 83.7 415.2 84.8 410.1 85.8 404.8 86.5 399.4 86.9 394 87 388.6 86.9 383.2 86.5 377.9 85.8 372.8 84.8 368 83.7 363.4 82.2 359.2 80.6 355.4 78.7 351.9 76.7 349 74.5 346.5 72.2 344.5 69.7 343.1 67.2 342.3 64.6 342 62 342.3 59.4 343.1 56.8 344.5 54.3 346.5 51.8 349 49.5 351.9 47.3 355.4 45.3 359.2 43.4 363.4 41.8 368 40.3 372.8 39.2 377.9 38.2 383.2 37.5 388.6 37.1 394 37 399.4 37.1 404.8 37.5 410.1 38.2 415.2 39.2 420 40.3 424.6 41.8 428.8 43.4 432.6 45.3 436.1 47.3 439 49.5 441.5 51.8 443.5 54.3 444.9 56.8 445.7 59.4 thin fill=green
text 400 71.9 "IPv6 network" center bold size=6.8
text 400 63.3 "Hubballi" center bold size=6.8
poly 305 62 304.6 64.9 303.4 67.8 301.3 70.7 298.5 73.4 295 76 290.7 78.5 285.7 80.7 280.2 82.8 274.1 84.7 267.5 86.2 260.5 87.6 253.2 88.6 245.6 89.4 237.8 89.8 230 90 222.2 89.8 214.4 89.4 206.8 88.6 199.5 87.6 192.5 86.2 185.9 84.7 179.8 82.8 174.3 80.7 169.3 78.5 165 76 161.5 73.4 158.7 70.7 156.6 67.8 155.4 64.9 155 62 155.4 59.1 156.6 56.2 158.7 53.3 161.5 50.6 165 48 169.3 45.5 174.3 43.3 179.8 41.2 185.9 39.3 192.5 37.8 199.5 36.4 206.8 35.4 214.4 34.6 222.2 34.2 230 34 237.8 34.2 245.6 34.6 253.2 35.4 260.5 36.4 267.5 37.8 274.1 39.3 280.2 41.2 285.7 43.3 290.7 45.5 295 48 298.5 50.6 301.3 53.3 303.4 56.2 304.6 59.1 thin fill=grey
text 230 75.4 "IPv4 network" center bold size=6.8
circle 130 54 11 thin fill=cream
text 130 51.4 "R1" center bold size=6.8
circle 330 54 11 thin fill=cream
text 330 51.4 "R2" center bold size=6.8
poly 155 47.5 305 47.5 305 60.5 155 60.5 thin fill=white
text 230 51.6 "tunnel" center size=6.6
arrow 141.5 54 155 54 navy
arrow 305 54 318.5 54 navy
poly 20 7 54 7 54 21 20 21 thin fill=blue
text 37 11.6 "IPv6" center bold size=6.6
poly 54 7 94 7 94 21 54 21 thin fill=white
text 74 11.6 "data" center bold size=6.6
poly 165 7 199 7 199 21 165 21 thin fill=pink
text 182 11.6 "IPv4" center bold size=6.6
poly 199 7 233 7 233 21 199 21 thin fill=blue
text 216 11.6 "IPv6" center bold size=6.6
poly 233 7 293 7 293 21 233 21 thin fill=white
text 263 11.6 "data" center bold size=6.6
poly 366 7 400 7 400 21 366 21 thin fill=blue
text 383 11.6 "IPv6" center bold size=6.6
poly 400 7 440 7 440 21 400 21 thin fill=white
text 420 11.6 "data" center bold size=6.6
arrow 98 14 161 14 thin
arrow 297 14 362 14 thin
:::

## 3.5.2 Internetwork routing

Each network is operated independently, often by an ISP. It is an **autonomous system (AS)**. Inside, an **intradomain** (interior gateway) protocol is used; between the networks an **interdomain** (exterior gateway) protocol, which must be the same everywhere: **BGP**.

## 3.5.3 Packet fragmentation

Each network has a maximum packet size, the **MTU** (maximum transmission unit): Ethernet 1500 bytes, 802.11 2272 bytes. A packet that is too large is broken into **fragments**.

- **Transparent fragmentation:** the exit router of the small-packet network puts the fragments together again.
- **Nontransparent fragmentation:** the fragments are put together only at the **destination host**. IP uses this method.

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

:::note Example 7 (fragmentation)
An IP packet of 5020 bytes (20-byte header) must cross a network with an MTU of 1420 bytes. Find the fragments.
Each fragment carries 1420 − 20 = 1400 bytes; 1400 is divisible by 8. 5000 = 3 × 1400 + 800, so there are **4 fragments** with 1400, 1400, 1400 and 800 bytes. Offsets in units of 8 bytes: **0, 175, 350, 525**. MF = 1, 1, 1, 0.
:::

If one fragment is lost, the whole packet must be sent again. So the modern method is **path MTU discovery**: each packet is sent with the DF bit (don't fragment). A router that cannot forward it returns an error message with the right size, and the source sends smaller packets.

# 3.6 The Network Layer in the Internet

The Internet is a collection of many networks (autonomous systems) connected by **IP**, which gives a **best-effort** way to carry packets from the source to the destination.

## 3.6.1 The IP version 4 protocol

An IPv4 datagram has a header (20 bytes fixed and an optional part) and a payload.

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

## 3.6.2 IP addresses

An IPv4 address has **32 bits** and is written in **dotted decimal notation**, for example 172.20.8.35. It belongs to a network **interface**, not to a host; a router has several. It has two parts: a **network** portion (prefix) and a **host** portion.

A block is written as address/length, for example 172.20.0.0/16. The **subnet mask** has 1s in the network portion. The router does an AND of the mask and the address to get the network.

**Classful addressing (old).** The addresses were divided into five classes. Class A was too large and class C too small for most organizations, so many addresses were wasted.

:::fig The address classes of IPv4 (used until 1993)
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

**Special addresses:** 0.0.0.0 (this host), 255.255.255.255 (broadcast on the local network), host part all 1s (broadcast on that network), 127.x.x.x (**loopback**, for tests).

**Subnets.** A block of addresses can be split into parts inside the organization, while it still looks like one network from outside. No change is needed in the outside world.

:::note Example 8 (subnetting)
A college has the block 192.168.40.0/24. Four departments need 100, 50, 25 and 10 addresses. Divide the block.
| Department | Needs | Prefix | Subnet | Range of the last byte | Usable |
|---|---|---|---|---|---|
| 1 | 100 | /25 | 192.168.40.0/25 | 0 to 127 | 126 |
| 2 | 50 | /26 | 192.168.40.128/26 | 128 to 191 | 62 |
| 3 | 25 | /27 | 192.168.40.192/27 | 192 to 223 | 30 |
| 4 | 10 | /28 | 192.168.40.224/28 | 224 to 239 | 14 |
The first address of each subnet is the network, and the last one is its broadcast address. The block 192.168.40.240/28 is still free.
:::

**CIDR (Classless InterDomain Routing).** The blocks have a variable size, without classes. Several small prefixes are combined into one larger prefix: **route aggregation** or a **supernet**. If more than one entry of the table matches, the **longest matching prefix** is used.

:::note Example 9 (aggregation)
Combine the blocks 200.10.8.0/24, 200.10.9.0/24, 200.10.10.0/24 and 200.10.11.0/24.
The third bytes are 000010**00**, 000010**01**, 000010**10** and 000010**11**. The first 22 bits are equal, so the result is **200.10.8.0/22**.
:::

**Python program: subnets and the longest matching prefix**

```
def to_int(ip): return sum(int(x) * 256 ** (3 - i) for i, x in enumerate(ip.split(".")))
def to_ip(v): return ".".join(str(v >> s & 255) for s in (24, 16, 8, 0))

def info(cidr):
    ip, length = cidr.split("/")
    mask = 2 ** 32 - 2 ** (32 - int(length))
    net = to_int(ip) & mask
    last = net + 2 ** (32 - int(length)) - 1
    print(f"{cidr}: mask {to_ip(mask)}, network {to_ip(net)}, "
          f"broadcast {to_ip(last)}, hosts {last - net - 1}")

def lookup(routes, ip):                      # longest matching prefix
    best = (-1, None)
    for cidr, line in routes:
        net, length = cidr.split("/")
        shift = 32 - int(length)
        if to_int(ip) >> shift == to_int(net) >> shift:
            best = max(best, (int(length), line))
    return best

info("10.45.77.200/20")
info("192.168.40.130/26")
routes = [("172.20.0.0/16", "line 0"), ("172.20.64.0/18", "line 1"),
          ("172.20.96.0/20", "line 2"), ("0.0.0.0/0", "line 3")]
for ip in ("172.20.100.7", "172.20.120.1", "172.20.200.9", "192.0.2.7"):
    print(ip, "-> prefix /%d, %s" % lookup(routes, ip))
```

**Output:**

```
10.45.77.200/20: mask 255.255.240.0, network 10.45.64.0, broadcast 10.45.79.255, hosts 4094
192.168.40.130/26: mask 255.255.255.192, network 192.168.40.128, broadcast 192.168.40.191, hosts 62
172.20.100.7 -> prefix /20, line 2
172.20.120.1 -> prefix /18, line 1
172.20.200.9 -> prefix /16, line 0
192.0.2.7 -> prefix /0, line 3
```

**Network address translation (NAT).** IPv4 addresses are scarce. A home or company gets one public address. Inside, each computer has a private address from 10.0.0.0/8, 172.16.0.0/12 or 192.168.0.0/16. The **NAT box** replaces the private source address by the public address and the source **port** by an index into its table. The reply is translated back.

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

Objections: an IP address no longer identifies one machine; end-to-end connectivity is broken; the NAT box holds the state of the connections; the layers are not independent, because the port of the transport layer is changed.

## 3.6.3 IP version 6

Goals of IPv6: billions of hosts, smaller routing tables, a **simpler** protocol so that routers are faster, better **security**, attention to the type of service, multicasting, mobility, and coexistence with the old protocol.

Main improvements over IPv4:

- addresses of **128 bits** (16 bytes);
- a simplified header with **7 fields** (IPv4 has 13);
- better support for options (extension headers);
- security: authentication and privacy;
- more attention to the quality of service.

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

- **Version:** 6. **Differentiated services:** as in IPv4.
- **Flow label:** marks packets that belong together, a pseudo-connection.
- **Payload length:** the number of bytes after the 40-byte header.
- **Next header:** the kind of extension header that follows, or the transport protocol (TCP, UDP).
- **Hop limit:** as the time to live.

**Writing addresses:** eight groups of four hexadecimal digits, separated by colons. Leading zeros in a group can be omitted, and **one** run of zero groups can be replaced by two colons.

:::note Example 10 (short form of an IPv6 address)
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

**Extension headers:** hop-by-hop options, destination options, routing, fragmentation, authentication, and encrypted security payload.

## 3.6.4 Internet control protocols

**ICMP (Internet Control Message Protocol)** reports errors and tests the network.

| Message | Meaning |
|---|---|
| Destination unreachable | The packet could not be delivered |
| Time exceeded | The time to live reached 0 (used by **traceroute**) |
| Parameter problem | Invalid header field |
| Redirect | Teaches a host a better route |
| Echo, echo reply | Is the machine alive? (used by **ping**) |

**ARP (Address Resolution Protocol)** finds the Ethernet address for an IP address. The host **broadcasts** "Who owns this IP address?", and the owner answers with its 48-bit Ethernet address. The result is kept in a **cache**. For a host on another network, the packet is sent to the Ethernet address of the **default gateway** (router).

**DHCP (Dynamic Host Configuration Protocol)** gives a computer its IP address, the subnet mask, the default gateway and the DNS servers. The address is **leased** for a fixed time.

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

## 3.6.5 Label switching (MPLS)

**MultiProtocol Label Switching** puts a 4-byte header with a **20-bit label** in front of the IP packet (between the layer 2 and layer 3 headers). The routers forward on the basis of the label, an index into a table. The label is **swapped** at each hop. Flows that end at the same point can share one label (forwarding equivalence class).

## 3.6.6 OSPF and BGP

:::fig Interior routing (OSPF) and exterior routing (BGP)
type: draw
size: 460 97
poly 200 49 199.5 53.4 198 57.7 195.6 62 192.2 66.1 187.9 70 182.8 73.7 176.9 77.1 170.2 80.2 162.9 83 155 85.4 146.6 87.4 137.8 88.9 128.7 90.1 119.4 90.8 110 91 100.6 90.8 91.3 90.1 82.2 88.9 73.4 87.4 65 85.4 57.1 83 49.8 80.2 43.1 77.1 37.2 73.7 32.1 70 27.8 66.1 24.4 62 22 57.7 20.5 53.4 20 49 20.5 44.6 22 40.3 24.4 36 27.8 31.9 32.1 28 37.2 24.3 43.1 20.9 49.8 17.8 57.1 15 65 12.6 73.4 10.6 82.2 9.1 91.3 7.9 100.6 7.2 110 7 119.4 7.2 128.7 7.9 137.8 9.1 146.6 10.6 155 12.6 162.9 15 170.2 17.8 176.9 20.9 182.8 24.3 187.9 28 192.2 31.9 195.6 36 198 40.3 199.5 44.6 thin fill=blue
poly 440 49 439.5 53.4 438 57.7 435.6 62 432.2 66.1 427.9 70 422.8 73.7 416.9 77.1 410.2 80.2 402.9 83 395 85.4 386.6 87.4 377.8 88.9 368.7 90.1 359.4 90.8 350 91 340.6 90.8 331.3 90.1 322.2 88.9 313.4 87.4 305 85.4 297.1 83 289.8 80.2 283.1 77.1 277.2 73.7 272.1 70 267.8 66.1 264.4 62 262 57.7 260.5 53.4 260 49 260.5 44.6 262 40.3 264.4 36 267.8 31.9 272.1 28 277.2 24.3 283.1 20.9 289.8 17.8 297.1 15 305 12.6 313.4 10.6 322.2 9.1 331.3 7.9 340.6 7.2 350 7 359.4 7.2 368.7 7.9 377.8 9.1 386.6 10.6 395 12.6 402.9 15 410.2 17.8 416.9 20.9 422.8 24.3 427.9 28 432.2 31.9 435.6 36 438 40.3 439.5 44.6 thin fill=green
text 110 76.4 "AS 1 (OSPF inside)" center bold size=6.8
text 350 76.4 "AS 2 (OSPF inside)" center bold size=6.8
line 56 49 110 59 navy
line 56 49 110 27 navy
line 110 59 166 45 navy
line 110 27 166 45 navy
line 294 45 350 59 navy
line 294 45 350 27 navy
line 350 59 404 49 navy
line 350 27 404 49 navy
line 176 45 284 45 red
text 230 50.4 "BGP" center bold size=7.4
circle 56 49 8 thin fill=cream
circle 110 59 8 thin fill=cream
circle 110 27 8 thin fill=cream
circle 166 45 8 thin fill=cream
circle 294 45 8 thin fill=cream
circle 350 59 8 thin fill=cream
circle 350 27 8 thin fill=cream
circle 404 49 8 thin fill=cream
:::

**OSPF (Open Shortest Path First)** is an interior gateway protocol based on **link state routing**.

- It is open (not owned by a company), supports several distance metrics, adapts quickly, balances the load over **equal-cost paths** and has some security.
- A large AS is divided into **areas**. All areas are connected to the **backbone area** (area 0). Routers: internal routers, area border routers, backbone routers and AS boundary routers.
- On a LAN one router is chosen as the **designated router**.
- Messages: Hello, Link state update, Link state ack, Database description, Link state request.

**BGP (Border Gateway Protocol)** is the exterior gateway protocol.

- Here **policy** matters: politics, security and money. Example: do not carry traffic for others without payment.
- A customer buys **transit** from its provider. Two ISPs can exchange their traffic free of charge: **peering**.
- BGP is a form of distance vector protocol, a **path vector** protocol: it stores the complete **path** of ASes, not only the distance. A router that sees its own AS in the path discards the route. So there are no loops and no count to infinity.
- BGP routers communicate over **TCP** connections.

| Point | OSPF | BGP |
|---|---|---|
| Used | Inside an AS | Between ASes |
| Method | Link state, Dijkstra | Path vector |
| Aim | The best path | Path allowed by policy |
| Runs over | IP directly | TCP |

# 3.7 Practice (with answers)

:::panel
1. **What is the difference between routing and forwarding?** Routing fills the tables; forwarding looks up the line for each packet.
2. **State the optimality principle.** Each part of an optimal path is itself optimal.
3. **Which algorithm has the count-to-infinity problem?** Distance vector routing.
4. **Which algorithm does a router use after it has all link state packets?** Dijkstra's shortest path algorithm.
5. **A token bucket has B = 6 MB and R = 4 MB/s; M = 16 MB/s. How long is the burst?** 6/(16 − 4) = 0.5 s.
6. **Find the network of 10.45.77.200/20.** 10.45.64.0/20.
7. **How many usable hosts are in a /27?** 2^{5} − 2 = 30.
8. **Which field stops packets that go round in a loop?** Time to live (hop limit in IPv6).
9. **What does ARP do?** It finds the Ethernet address for an IP address.
10. **Which protocol connects autonomous systems?** BGP.
:::

# Quick Revision

:::panel
- Datagram: full address, independent routing. Virtual circuit: setup, short label, same route.
- Dijkstra: make the smallest label permanent. Distance vector: X_{i} + m, take the minimum.
- Link state: neighbours, costs, packet, flooding, Dijkstra.
- Flooding: hop counter and sequence numbers. Reverse path forwarding, spanning tree.
- Mobile host: home agent, care-of address, tunnel.
- Congestion: provisioning, traffic-aware routing, admission control, throttling, load shedding.
- Choke packet, ECN, backpressure, RED.
- Leaky bucket: constant rate. Token bucket: S = B/(M − R).
- WFQ: F = max(A, previous F) + L/W. RSVP for flows, DiffServ for classes.
- IPv4: 32 bits, 20-byte header. IPv6: 128 bits, 40-byte header, no checksum.
- CIDR: longest matching prefix. NAT: private address + port to public address + port.
- ICMP errors, ARP Ethernet address, DHCP IP address. OSPF inside, BGP between ASes.
:::

# 3.8 Important Exam Questions

:::panel
1. Explain the network layer design issues. Compare datagram and virtual-circuit networks.
2. Explain the optimality principle and Dijkstra's shortest path algorithm with an example.
3. Explain distance vector routing with an example and the count-to-infinity problem.
4. Explain link state routing with its five steps.
5. Explain flooding, hierarchical routing and broadcast routing.
6. Explain the routing for mobile hosts.
7. Explain the approaches to congestion control.
8. Explain traffic throttling (choke packets, ECN, backpressure) and load shedding with RED.
9. Explain the leaky bucket and the token bucket algorithms.
10. Explain packet scheduling with fair queueing. Compare integrated and differentiated services.
11. Explain tunneling and packet fragmentation.
12. Explain the IPv4 header with a diagram.
13. Explain IP addresses, subnets, CIDR and NAT.
14. Explain the IPv6 header and compare IPv4 with IPv6.
15. Explain ICMP, ARP and DHCP. Write a note on OSPF and BGP.
:::
