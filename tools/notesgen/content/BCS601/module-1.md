---
code: BCS601
subject: Cloud Computing
scheme: VTU 2022 Scheme
module: 1
title: Distributed System Models and Enabling Technologies
syllabus: Scalable computing over the Internet, technologies for network-based systems, system models for distributed and cloud computing, software environments for distributed systems and clouds, performance, security and energy efficiency. (Text: Kai Hwang, Geoffrey C. Fox and Jack J. Dongarra, Distributed and Cloud Computing, chapter 1: 1.1 to 1.5) 
---

# 1.1 Scalable Computing over the Internet

Forty years ago one large computer did all the work in one room. Today billions of people use the Internet every day, and a single computer can never serve them. The work is shared by a large number of computers in **data centers**. This module explains how computing reached this stage, which technologies made it possible, and what the main models of distributed systems are.

## 1.1.1 The age of Internet computing

**Platform evolution.** Computer technology has passed through five generations. Each of them lasted about 10 to 20 years, and the next one began before the earlier one ended.

| Period | Main platform | Typical user |
|---|---|---|
| 1950 to 1970 | A few **mainframes** | Large companies and governments |
| 1960 to 1980 | Low-cost **minicomputers** | Small companies, colleges |
| 1970 to 1990 | **Personal computers** with VLSI microprocessors | Every person |
| 1980 to 2000 | **Portable computers** and wireless devices | People on the move |
| From 1990 | **HPC and HTC systems** hidden in clusters, grids and Internet clouds | Everybody, through the web |

**Two directions of growth.** The systems of the last period grew in two directions:

- **High-performance computing (HPC)** gives raw speed. The speed of the best systems is measured in floating-point operations per second (flops) with the **Linpack** benchmark. Supercomputers moved from Gflops to Pflops and beyond. HPC is used for weather, science and engineering problems, but by a small group of users.
- **High-throughput computing (HTC)** gives a high **number of tasks finished per unit of time**. It is used for Internet searches and web services by millions of users at the same time. Here the cost, the energy saving, the security and the reliability are as important as the speed.

:::fig From HPC and HTC systems to clusters, grids and clouds
type: draw
size: 460 144
poly 22 103.6 118 103.6 118 125.6 22 125.6 thin fill=blue
text 70 111.9 "HPC systems" center bold size=7.6
poly 22 23.6 118 23.6 118 45.6 22 45.6 thin fill=green
text 70 31.9 "HTC systems" center bold size=7.6
poly 149 99.6 241 99.6 241 129.6 149 129.6 thin fill=blue
text 195 116.4 "Clusters," center size=7
text 195 107.8 "MPPs" center size=7
poly 149 19.6 241 19.6 241 49.6 149 49.6 thin fill=green
text 195 36.4 "P2P networks," center size=7
text 195 27.8 "file sharing" center size=7
poly 264 57.6 356 57.6 356 91.6 264 91.6 thin fill=cream
text 310 76.4 "Computational" center size=7
text 310 67.8 "and data grids" center size=7
poly 379 51.6 457 51.6 457 97.6 379 97.6 thin fill=pink
text 418 76 "Internet" center bold size=8
text 418 67.4 "clouds" center bold size=8
arrow 118 114.6 149 114.6 navy
arrow 118 34.6 149 34.6 navy
arrow 241 106.6 276 91.6 navy
arrow 241 42.6 276 57.6 navy
arrow 356 74.6 379 74.6 navy
text 195 132 "same kind of nodes" center size=6.6
text 195 7 "different kinds of nodes" center size=6.6
text 310 97 "SOA, web services" center size=6.6
text 418 102 "virtualization" center size=6.6
:::

On the HPC side, large parallel supercomputers were replaced by **clusters** of cooperating computers. On the HTC side, **peer-to-peer (P2P) networks** were formed for file sharing and content delivery. Clusters, P2P networks, grids and web services then came together in **cloud computing**.

**Three new computing paradigms.** With **SOA** (service-oriented architecture), web services became usual. With virtualization, Internet **clouds** became possible. With **RFID** tags, **GPS** and sensors, the **Internet of Things (IoT)** began.

**Computing paradigm distinctions.** These terms overlap, so learn the difference.

| Paradigm | Meaning |
|---|---|
| **Centralized computing** | All resources (processors, memory, storage) are in one physical system, tightly coupled under one operating system |
| **Parallel computing** | All processors are either tightly coupled with a shared memory or loosely coupled with distributed memory. They work together on one problem |
| **Distributed computing** | Many autonomous computers, each with its own private memory, communicate through a network by **message passing** |
| **Cloud computing** | A pool of resources, centralized or distributed, physical or virtual, is offered over the Internet as a service. It can use parallel computing, distributed computing or both |

:::note Design objectives of future HPC and HTC systems
- **Efficiency:** good use of the resources. In HPC this means using massive parallelism; in HTC it means job throughput, data access and power saving.
- **Dependability:** reliability and self-management from the chip to the whole system, with quality of service (QoS) even when some parts fail.
- **Adaptation in the programming model:** support for billions of job requests over very large data sets.
- **Flexibility in application deployment:** the system must run well for both science (HPC) and business (HTC).
:::

## 1.1.2 Scalable computing trends and new paradigms

**Degrees of parallelism.** Parallelism has grown from very small to very large units of work.

| Degree | What runs in parallel |
|---|---|
| **Bit-level (BLP)** | The word size grew from 4 to 8, 16, 32 and 64 bits, so more bits are processed in one step |
| **Instruction-level (ILP)** | Many instructions at the same time: pipelining, superscalar, VLIW and multithreading. It needs branch prediction, dynamic scheduling and speculation |
| **Data-level (DLP)** | One instruction works on many data items (SIMD, vector machines, GPUs) |
| **Task-level (TLP)** | Different tasks run on the cores of a chip multiprocessor (CMP) |
| **Job-level (JLP)** | Whole jobs run on different machines of a distributed system |

The coarse-grain parallelism (job level) is built on top of the fine-grain parallelism (bit and instruction level).

**Innovative applications.** All the systems need efficiency, transparency in data access, resource allocation, scheduling, security, programmability and so on. Their users come from four areas:

| Domain | Examples |
|---|---|
| Science and engineering | Scientific simulation, genome analysis, earthquake and weather prediction |
| Business, education, services, health care | E-commerce, banking, stock exchange, hospital automation, distance learning |
| Internet and web services | Web search, data centers, decision making, traffic monitoring, social networks |
| Mission-critical | Military command, crisis management, air traffic control |

**The trend toward utility computing.** In **utility computing** a customer gets computing resources from a **paid provider**, just like electricity or water. Web services, data centers, utility computing, service computing, grid and cloud computing share some features: they are **ubiquitous** (available everywhere), **reliable**, **scalable**, **autonomic** (they manage themselves) and **composable** with an agreed quality of service (QoS and SLA).

**The hype cycle of new technologies.** A new technology passes through five stages before it becomes useful for all.

:::fig The hype cycle of a new technology
type: draw
size: 460 159
arrow 36 21.6 440 21.6 thin
arrow 36 21.6 36 147.6 thin
text 438 7 "time" right size=7
text 40 147 "expectations" left size=7
pline 40.0 27.6 41.8 27.9 44.2 28.2 47.0 28.4 50.1 28.7 53.4 29.1 56.9 29.7 60.4 30.6 63.8 31.8 67.1 33.5 70.0 35.6 72.7 38.3 75.4 41.4 78.0 45 80.6 48.9 83.1 53.1 85.6 57.5 88.0 62 90.4 66.6 92.7 71.1 95.0 75.6 97.2 80.2 99.4 85.3 101.6 90.6 103.7 96 105.8 101.5 107.7 106.8 109.7 111.7 111.5 116.3 113.3 120.3 115.0 123.6 116.6 126.2 118.0 128.3 119.4 130 120.7 131.2 121.9 132.1 123.1 132.7 124.2 133.1 125.4 133.4 126.7 133.5 128.0 133.6 129.3 133.7 130.7 133.6 132.0 133.5 133.3 133.1 134.7 132.6 136.1 131.8 137.5 130.8 138.9 129.4 140.4 127.7 142.0 125.6 143.6 123 145.3 119.9 147.0 116.3 148.8 112.4 150.6 108.2 152.5 104 154.3 99.7 156.2 95.4 158.1 91.4 160.0 87.6 161.9 83.9 163.9 80.2 165.9 76.4 167.9 72.6 169.9 68.8 171.9 65.3 173.9 61.9 176.0 58.8 178.0 56 180.0 53.6 182.0 51.6 184.0 49.8 185.9 48.4 187.9 47.2 189.9 46.2 191.9 45.4 193.9 44.8 195.9 44.3 197.9 43.9 200.0 43.6 202.0 43.4 204.0 43.3 205.9 43.4 207.9 43.6 209.9 44 212.0 44.5 214.2 45.1 216.5 45.8 219.1 46.7 222.0 47.6 225.1 48.7 228.4 50.1 231.8 51.6 235.5 53.2 239.2 55 243.2 56.8 247.2 58.6 251.4 60.3 255.6 62 260.0 63.6 264.5 65.1 269.2 66.6 274.1 68.2 279.1 69.7 284.2 71.2 289.4 72.6 294.6 74 299.8 75.3 304.9 76.5 310.0 77.6 315.0 78.6 319.8 79.5 324.7 80.3 329.5 81.1 334.4 81.8 339.3 82.4 344.3 83 349.4 83.6 354.6 84.1 360.0 84.6 365.9 85.1 372.3 85.5 379.2 85.9 386.2 86.2 393.1 86.5 399.8 86.8 406.1 87 411.7 87.3 416.4 87.4 420.0 87.6 red
text 58 41 "1" center bold size=8
text 128 137 "2" center bold size=8
text 200 27 "3" center bold size=8
text 266 70 "4" center bold size=8
text 390 91 "5" center bold size=8
poly 227 109.6 433 109.6 433 145.6 227 145.6 thin fill=cream
text 330 129.3 "1 trigger  2 peak  3 trough" center size=7.2
text 330 120.7 "4 slope  5 plateau of productivity" center size=7.2
:::

1. **Technology trigger:** the idea is born and there is much interest.
2. **Peak of inflated expectations:** people expect far too much.
3. **Trough of disillusionment:** the product does not meet the hopes, and the interest falls.
4. **Slope of enlightenment:** the real benefits are slowly understood.
5. **Plateau of productivity:** the technology is stable and widely used.

Cloud technology was near the peak around 2010, and has now reached the stable stage.

## 1.1.3 The Internet of Things and cyber-physical systems

**Internet of Things.** The traditional Internet connects machine to machine or web page to web page. The IoT connects the **things of daily life**: tools, devices, cars, animals, rooms. They are tagged with RFID or have a sensor or a GPS receiver. With IPv6 there are enough addresses (2^{128}) for every object on earth. The communication can be **human to human (H2H), human to thing (H2T) or thing to thing (T2T)**, at any place and at any time. Smart homes, smart power grids and smart cities are examples.

**Cyber-physical system (CPS).** A CPS joins **computation, communication and control** (the three Cs) into a closed loop between the physical world and the information world. The IoT stresses the connections between the objects; the CPS explores applications such as a car that brakes by itself or a robot in an operation theatre.

# 1.2 Technologies for Network-Based Systems

## 1.2.1 Multicore CPUs and multithreading

**Advances in processors.** Modern processors are **multicore**: two, four, eight or many more cores on one chip. A processor that has n cores can do about n tasks in parallel. The clock rate rose from 10 MHz to about 4 GHz in 30 years, but it stopped there because the chip becomes too hot. So designers now add cores and not frequency.

In a typical multicore chip each core has its **private L1 cache**, and the **L2 (or L3) cache is shared** by all cores. A chip with a few powerful cores is a **multicore CPU**; a chip with hundreds of simple cores is a **many-core GPU**.

**Multithreading technology.** A processor has a number of functional units. In every cycle there are "issue slots" that may be filled or empty. Five designs fill them in different ways.

:::fig Five ways of filling the issue slots of a processor
type: draw
size: 460 137
text 30 125 "Superscalar" center bold size=6.8
text 30 116 "" center bold size=6.8
poly 8.5 103.1 18.5 103.1 18.5 112.1 8.5 112.1 thin fill=blue
poly 19.5 103.1 29.5 103.1 29.5 112.1 19.5 112.1 thin fill=blue
poly 30.5 103.1 40.5 103.1 40.5 112.1 30.5 112.1 thin fill=white
poly 41.5 103.1 51.5 103.1 51.5 112.1 41.5 112.1 thin fill=white
poly 8.5 93.1 18.5 93.1 18.5 102.1 8.5 102.1 thin fill=blue
poly 19.5 93.1 29.5 93.1 29.5 102.1 19.5 102.1 thin fill=white
poly 30.5 93.1 40.5 93.1 40.5 102.1 30.5 102.1 thin fill=white
poly 41.5 93.1 51.5 93.1 51.5 102.1 41.5 102.1 thin fill=white
poly 8.5 83.1 18.5 83.1 18.5 92.1 8.5 92.1 thin fill=blue
poly 19.5 83.1 29.5 83.1 29.5 92.1 19.5 92.1 thin fill=blue
poly 30.5 83.1 40.5 83.1 40.5 92.1 30.5 92.1 thin fill=blue
poly 41.5 83.1 51.5 83.1 51.5 92.1 41.5 92.1 thin fill=white
poly 8.5 73.1 18.5 73.1 18.5 82.1 8.5 82.1 thin fill=white
poly 19.5 73.1 29.5 73.1 29.5 82.1 19.5 82.1 thin fill=white
poly 30.5 73.1 40.5 73.1 40.5 82.1 30.5 82.1 thin fill=white
poly 41.5 73.1 51.5 73.1 51.5 82.1 41.5 82.1 thin fill=white
poly 8.5 63.1 18.5 63.1 18.5 72.1 8.5 72.1 thin fill=white
poly 19.5 63.1 29.5 63.1 29.5 72.1 19.5 72.1 thin fill=white
poly 30.5 63.1 40.5 63.1 40.5 72.1 30.5 72.1 thin fill=white
poly 41.5 63.1 51.5 63.1 51.5 72.1 41.5 72.1 thin fill=white
poly 8.5 53.1 18.5 53.1 18.5 62.1 8.5 62.1 thin fill=blue
poly 19.5 53.1 29.5 53.1 29.5 62.1 19.5 62.1 thin fill=blue
poly 30.5 53.1 40.5 53.1 40.5 62.1 30.5 62.1 thin fill=white
poly 41.5 53.1 51.5 53.1 51.5 62.1 41.5 62.1 thin fill=white
poly 8.5 43.1 18.5 43.1 18.5 52.1 8.5 52.1 thin fill=blue
poly 19.5 43.1 29.5 43.1 29.5 52.1 19.5 52.1 thin fill=white
poly 30.5 43.1 40.5 43.1 40.5 52.1 30.5 52.1 thin fill=white
poly 41.5 43.1 51.5 43.1 51.5 52.1 41.5 52.1 thin fill=white
poly 8.5 33.1 18.5 33.1 18.5 42.1 8.5 42.1 thin fill=blue
poly 19.5 33.1 29.5 33.1 29.5 42.1 19.5 42.1 thin fill=blue
poly 30.5 33.1 40.5 33.1 40.5 42.1 30.5 42.1 thin fill=blue
poly 41.5 33.1 51.5 33.1 51.5 42.1 41.5 42.1 thin fill=blue
poly 8.5 23.1 18.5 23.1 18.5 32.1 8.5 32.1 thin fill=blue
poly 19.5 23.1 29.5 23.1 29.5 32.1 19.5 32.1 thin fill=white
poly 30.5 23.1 40.5 23.1 40.5 32.1 30.5 32.1 thin fill=white
poly 41.5 23.1 51.5 23.1 51.5 32.1 41.5 32.1 thin fill=white
text 122 125 "Fine-grain" center bold size=6.8
text 122 116 "multithreaded" center bold size=6.8
poly 100.5 103.1 110.5 103.1 110.5 112.1 100.5 112.1 thin fill=blue
poly 111.5 103.1 121.5 103.1 121.5 112.1 111.5 112.1 thin fill=blue
poly 122.5 103.1 132.5 103.1 132.5 112.1 122.5 112.1 thin fill=blue
poly 133.5 103.1 143.5 103.1 143.5 112.1 133.5 112.1 thin fill=white
poly 100.5 93.1 110.5 93.1 110.5 102.1 100.5 102.1 thin fill=green
poly 111.5 93.1 121.5 93.1 121.5 102.1 111.5 102.1 thin fill=green
poly 122.5 93.1 132.5 93.1 132.5 102.1 122.5 102.1 thin fill=white
poly 133.5 93.1 143.5 93.1 143.5 102.1 133.5 102.1 thin fill=white
poly 100.5 83.1 110.5 83.1 110.5 92.1 100.5 92.1 thin fill=pink
poly 111.5 83.1 121.5 83.1 121.5 92.1 111.5 92.1 thin fill=pink
poly 122.5 83.1 132.5 83.1 132.5 92.1 122.5 92.1 thin fill=white
poly 133.5 83.1 143.5 83.1 143.5 92.1 133.5 92.1 thin fill=white
poly 100.5 73.1 110.5 73.1 110.5 82.1 100.5 82.1 thin fill=lav
poly 111.5 73.1 121.5 73.1 121.5 82.1 111.5 82.1 thin fill=white
poly 122.5 73.1 132.5 73.1 132.5 82.1 122.5 82.1 thin fill=white
poly 133.5 73.1 143.5 73.1 143.5 82.1 133.5 82.1 thin fill=white
poly 100.5 63.1 110.5 63.1 110.5 72.1 100.5 72.1 thin fill=blue
poly 111.5 63.1 121.5 63.1 121.5 72.1 111.5 72.1 thin fill=blue
poly 122.5 63.1 132.5 63.1 132.5 72.1 122.5 72.1 thin fill=blue
poly 133.5 63.1 143.5 63.1 143.5 72.1 133.5 72.1 thin fill=white
poly 100.5 53.1 110.5 53.1 110.5 62.1 100.5 62.1 thin fill=green
poly 111.5 53.1 121.5 53.1 121.5 62.1 111.5 62.1 thin fill=green
poly 122.5 53.1 132.5 53.1 132.5 62.1 122.5 62.1 thin fill=white
poly 133.5 53.1 143.5 53.1 143.5 62.1 133.5 62.1 thin fill=white
poly 100.5 43.1 110.5 43.1 110.5 52.1 100.5 52.1 thin fill=pink
poly 111.5 43.1 121.5 43.1 121.5 52.1 111.5 52.1 thin fill=white
poly 122.5 43.1 132.5 43.1 132.5 52.1 122.5 52.1 thin fill=white
poly 133.5 43.1 143.5 43.1 143.5 52.1 133.5 52.1 thin fill=white
poly 100.5 33.1 110.5 33.1 110.5 42.1 100.5 42.1 thin fill=lav
poly 111.5 33.1 121.5 33.1 121.5 42.1 111.5 42.1 thin fill=lav
poly 122.5 33.1 132.5 33.1 132.5 42.1 122.5 42.1 thin fill=white
poly 133.5 33.1 143.5 33.1 143.5 42.1 133.5 42.1 thin fill=white
poly 100.5 23.1 110.5 23.1 110.5 32.1 100.5 32.1 thin fill=blue
poly 111.5 23.1 121.5 23.1 121.5 32.1 111.5 32.1 thin fill=blue
poly 122.5 23.1 132.5 23.1 132.5 32.1 122.5 32.1 thin fill=blue
poly 133.5 23.1 143.5 23.1 143.5 32.1 133.5 32.1 thin fill=white
text 214 125 "Coarse-grain" center bold size=6.8
text 214 116 "multithreaded" center bold size=6.8
poly 192.5 103.1 202.5 103.1 202.5 112.1 192.5 112.1 thin fill=blue
poly 203.5 103.1 213.5 103.1 213.5 112.1 203.5 112.1 thin fill=blue
poly 214.5 103.1 224.5 103.1 224.5 112.1 214.5 112.1 thin fill=white
poly 225.5 103.1 235.5 103.1 235.5 112.1 225.5 112.1 thin fill=white
poly 192.5 93.1 202.5 93.1 202.5 102.1 192.5 102.1 thin fill=blue
poly 203.5 93.1 213.5 93.1 213.5 102.1 203.5 102.1 thin fill=blue
poly 214.5 93.1 224.5 93.1 224.5 102.1 214.5 102.1 thin fill=blue
poly 225.5 93.1 235.5 93.1 235.5 102.1 225.5 102.1 thin fill=white
poly 192.5 83.1 202.5 83.1 202.5 92.1 192.5 92.1 thin fill=blue
poly 203.5 83.1 213.5 83.1 213.5 92.1 203.5 92.1 thin fill=white
poly 214.5 83.1 224.5 83.1 224.5 92.1 214.5 92.1 thin fill=white
poly 225.5 83.1 235.5 83.1 235.5 92.1 225.5 92.1 thin fill=white
poly 192.5 73.1 202.5 73.1 202.5 82.1 192.5 82.1 thin fill=white
poly 203.5 73.1 213.5 73.1 213.5 82.1 203.5 82.1 thin fill=white
poly 214.5 73.1 224.5 73.1 224.5 82.1 214.5 82.1 thin fill=white
poly 225.5 73.1 235.5 73.1 235.5 82.1 225.5 82.1 thin fill=white
poly 192.5 63.1 202.5 63.1 202.5 72.1 192.5 72.1 thin fill=green
poly 203.5 63.1 213.5 63.1 213.5 72.1 203.5 72.1 thin fill=green
poly 214.5 63.1 224.5 63.1 224.5 72.1 214.5 72.1 thin fill=white
poly 225.5 63.1 235.5 63.1 235.5 72.1 225.5 72.1 thin fill=white
poly 192.5 53.1 202.5 53.1 202.5 62.1 192.5 62.1 thin fill=green
poly 203.5 53.1 213.5 53.1 213.5 62.1 203.5 62.1 thin fill=green
poly 214.5 53.1 224.5 53.1 224.5 62.1 214.5 62.1 thin fill=green
poly 225.5 53.1 235.5 53.1 235.5 62.1 225.5 62.1 thin fill=white
poly 192.5 43.1 202.5 43.1 202.5 52.1 192.5 52.1 thin fill=white
poly 203.5 43.1 213.5 43.1 213.5 52.1 203.5 52.1 thin fill=white
poly 214.5 43.1 224.5 43.1 224.5 52.1 214.5 52.1 thin fill=white
poly 225.5 43.1 235.5 43.1 235.5 52.1 225.5 52.1 thin fill=white
poly 192.5 33.1 202.5 33.1 202.5 42.1 192.5 42.1 thin fill=pink
poly 203.5 33.1 213.5 33.1 213.5 42.1 203.5 42.1 thin fill=pink
poly 214.5 33.1 224.5 33.1 224.5 42.1 214.5 42.1 thin fill=white
poly 225.5 33.1 235.5 33.1 235.5 42.1 225.5 42.1 thin fill=white
poly 192.5 23.1 202.5 23.1 202.5 32.1 192.5 32.1 thin fill=pink
poly 203.5 23.1 213.5 23.1 213.5 32.1 203.5 32.1 thin fill=pink
poly 214.5 23.1 224.5 23.1 224.5 32.1 214.5 32.1 thin fill=pink
poly 225.5 23.1 235.5 23.1 235.5 32.1 225.5 32.1 thin fill=white
text 306 125 "Two-core" center bold size=6.8
text 306 116 "CMP" center bold size=6.8
poly 284.5 103.1 294.5 103.1 294.5 112.1 284.5 112.1 thin fill=blue
poly 295.5 103.1 305.5 103.1 305.5 112.1 295.5 112.1 thin fill=white
poly 306.5 103.1 316.5 103.1 316.5 112.1 306.5 112.1 thin fill=green
poly 317.5 103.1 327.5 103.1 327.5 112.1 317.5 112.1 thin fill=green
poly 284.5 93.1 294.5 93.1 294.5 102.1 284.5 102.1 thin fill=blue
poly 295.5 93.1 305.5 93.1 305.5 102.1 295.5 102.1 thin fill=blue
poly 306.5 93.1 316.5 93.1 316.5 102.1 306.5 102.1 thin fill=green
poly 317.5 93.1 327.5 93.1 327.5 102.1 317.5 102.1 thin fill=white
poly 284.5 83.1 294.5 83.1 294.5 92.1 284.5 92.1 thin fill=white
poly 295.5 83.1 305.5 83.1 305.5 92.1 295.5 92.1 thin fill=white
poly 306.5 83.1 316.5 83.1 316.5 92.1 306.5 92.1 thin fill=green
poly 317.5 83.1 327.5 83.1 327.5 92.1 317.5 92.1 thin fill=green
poly 284.5 73.1 294.5 73.1 294.5 82.1 284.5 82.1 thin fill=blue
poly 295.5 73.1 305.5 73.1 305.5 82.1 295.5 82.1 thin fill=white
poly 306.5 73.1 316.5 73.1 316.5 82.1 306.5 82.1 thin fill=green
poly 317.5 73.1 327.5 73.1 327.5 82.1 317.5 82.1 thin fill=white
poly 284.5 63.1 294.5 63.1 294.5 72.1 284.5 72.1 thin fill=blue
poly 295.5 63.1 305.5 63.1 305.5 72.1 295.5 72.1 thin fill=blue
poly 306.5 63.1 316.5 63.1 316.5 72.1 306.5 72.1 thin fill=green
poly 317.5 63.1 327.5 63.1 327.5 72.1 317.5 72.1 thin fill=green
poly 284.5 53.1 294.5 53.1 294.5 62.1 284.5 62.1 thin fill=blue
poly 295.5 53.1 305.5 53.1 305.5 62.1 295.5 62.1 thin fill=white
poly 306.5 53.1 316.5 53.1 316.5 62.1 306.5 62.1 thin fill=white
poly 317.5 53.1 327.5 53.1 327.5 62.1 317.5 62.1 thin fill=white
poly 284.5 43.1 294.5 43.1 294.5 52.1 284.5 52.1 thin fill=blue
poly 295.5 43.1 305.5 43.1 305.5 52.1 295.5 52.1 thin fill=blue
poly 306.5 43.1 316.5 43.1 316.5 52.1 306.5 52.1 thin fill=green
poly 317.5 43.1 327.5 43.1 327.5 52.1 317.5 52.1 thin fill=white
poly 284.5 33.1 294.5 33.1 294.5 42.1 284.5 42.1 thin fill=white
poly 295.5 33.1 305.5 33.1 305.5 42.1 295.5 42.1 thin fill=white
poly 306.5 33.1 316.5 33.1 316.5 42.1 306.5 42.1 thin fill=green
poly 317.5 33.1 327.5 33.1 327.5 42.1 317.5 42.1 thin fill=white
poly 284.5 23.1 294.5 23.1 294.5 32.1 284.5 32.1 thin fill=blue
poly 295.5 23.1 305.5 23.1 305.5 32.1 295.5 32.1 thin fill=white
poly 306.5 23.1 316.5 23.1 316.5 32.1 306.5 32.1 thin fill=green
poly 317.5 23.1 327.5 23.1 327.5 32.1 317.5 32.1 thin fill=green
text 398 125 "Simultaneous" center bold size=6.8
text 398 116 "multithreaded" center bold size=6.8
poly 376.5 103.1 386.5 103.1 386.5 112.1 376.5 112.1 thin fill=blue
poly 387.5 103.1 397.5 103.1 397.5 112.1 387.5 112.1 thin fill=blue
poly 398.5 103.1 408.5 103.1 408.5 112.1 398.5 112.1 thin fill=green
poly 409.5 103.1 419.5 103.1 419.5 112.1 409.5 112.1 thin fill=pink
poly 376.5 93.1 386.5 93.1 386.5 102.1 376.5 102.1 thin fill=blue
poly 387.5 93.1 397.5 93.1 397.5 102.1 387.5 102.1 thin fill=green
poly 398.5 93.1 408.5 93.1 408.5 102.1 398.5 102.1 thin fill=green
poly 409.5 93.1 419.5 93.1 419.5 102.1 409.5 102.1 thin fill=lav
poly 376.5 83.1 386.5 83.1 386.5 92.1 376.5 92.1 thin fill=blue
poly 387.5 83.1 397.5 83.1 397.5 92.1 387.5 92.1 thin fill=pink
poly 398.5 83.1 408.5 83.1 408.5 92.1 398.5 92.1 thin fill=pink
poly 409.5 83.1 419.5 83.1 419.5 92.1 409.5 92.1 thin fill=lav
poly 376.5 73.1 386.5 73.1 386.5 82.1 376.5 82.1 thin fill=green
poly 387.5 73.1 397.5 73.1 397.5 82.1 387.5 82.1 thin fill=green
poly 398.5 73.1 408.5 73.1 408.5 82.1 398.5 82.1 thin fill=lav
poly 409.5 73.1 419.5 73.1 419.5 82.1 409.5 82.1 thin fill=white
poly 376.5 63.1 386.5 63.1 386.5 72.1 376.5 72.1 thin fill=blue
poly 387.5 63.1 397.5 63.1 397.5 72.1 387.5 72.1 thin fill=blue
poly 398.5 63.1 408.5 63.1 408.5 72.1 398.5 72.1 thin fill=green
poly 409.5 63.1 419.5 63.1 419.5 72.1 409.5 72.1 thin fill=pink
poly 376.5 53.1 386.5 53.1 386.5 62.1 376.5 62.1 thin fill=pink
poly 387.5 53.1 397.5 53.1 397.5 62.1 387.5 62.1 thin fill=lav
poly 398.5 53.1 408.5 53.1 408.5 62.1 398.5 62.1 thin fill=lav
poly 409.5 53.1 419.5 53.1 419.5 62.1 409.5 62.1 thin fill=blue
poly 376.5 43.1 386.5 43.1 386.5 52.1 376.5 52.1 thin fill=blue
poly 387.5 43.1 397.5 43.1 397.5 52.1 387.5 52.1 thin fill=green
poly 398.5 43.1 408.5 43.1 408.5 52.1 398.5 52.1 thin fill=green
poly 409.5 43.1 419.5 43.1 419.5 52.1 409.5 52.1 thin fill=white
poly 376.5 33.1 386.5 33.1 386.5 42.1 376.5 42.1 thin fill=green
poly 387.5 33.1 397.5 33.1 397.5 42.1 387.5 42.1 thin fill=pink
poly 398.5 33.1 408.5 33.1 408.5 42.1 398.5 42.1 thin fill=pink
poly 409.5 33.1 419.5 33.1 419.5 42.1 409.5 42.1 thin fill=lav
poly 376.5 23.1 386.5 23.1 386.5 32.1 376.5 32.1 thin fill=blue
poly 387.5 23.1 397.5 23.1 397.5 32.1 387.5 32.1 thin fill=blue
poly 398.5 23.1 408.5 23.1 408.5 32.1 398.5 32.1 thin fill=green
poly 409.5 23.1 419.5 23.1 419.5 32.1 409.5 32.1 thin fill=lav
text 2 67 "" left size=7.2
text 230 7 "each row is one cycle with four issue slots; each colour is one thread; white is an empty slot" center size=6.8
:::

| Design | How the slots are filled |
|---|---|
| **Four-issue superscalar** | Instructions of one thread only. Many slots stay empty |
| **Fine-grain multithreaded** | The processor changes the thread in **every cycle** |
| **Coarse-grain multithreaded** | It runs one thread for several cycles and changes only at a long delay, such as a cache miss |
| **Two-core chip multiprocessor (CMP)** | Each core runs its own thread in its own part of the slots |
| **Simultaneous multithreaded (SMT)** | Instructions from **different threads in the same cycle**. The use of the slots is best |

## 1.2.2 GPU computing to exascale and beyond

A **GPU (graphics processing unit)** is a co-processor on a graphics card. It takes the heavy graphics work from the CPU. It has hundreds or thousands of simple cores. Today GPUs are also used for general work; this is called **GPGPU** (general-purpose computing on GPUs). NVIDIA's **CUDA** is a well-known model for programming them.

:::fig A GPU works with the CPU on the parallel part of a program
type: draw
size: 460 144
poly 25 24.6 175 24.6 175 128.6 25 128.6 thin fill=white
text 100 132 "Multicore CPU" center bold size=7.6
poly 280 24.6 440 24.6 440 128.6 280 128.6 thin fill=white
text 360 132 "GPU (co-processor)" center bold size=7.6
poly 34 94.6 94 94.6 94 114.6 34 114.6 thin fill=blue
text 64 102.1 "core 1" center size=7
poly 106 94.6 166 94.6 166 114.6 106 114.6 thin fill=blue
text 136 102.1 "core 2" center size=7
poly 34 68.6 94 68.6 94 88.6 34 88.6 thin fill=blue
text 64 76.1 "core 3" center size=7
poly 106 68.6 166 68.6 166 88.6 106 88.6 thin fill=blue
text 136 76.1 "core 4" center size=7
poly 31 30.6 169 30.6 169 50.6 31 50.6 thin fill=cream
text 100 38 "main memory" center size=7.2
poly 287 112.6 297 112.6 297 120.6 287 120.6 thin fill=green
poly 299.4 112.6 309.4 112.6 309.4 120.6 299.4 120.6 thin fill=green
poly 311.8 112.6 321.8 112.6 321.8 120.6 311.8 120.6 thin fill=green
poly 324.2 112.6 334.2 112.6 334.2 120.6 324.2 120.6 thin fill=green
poly 336.6 112.6 346.6 112.6 346.6 120.6 336.6 120.6 thin fill=green
poly 349 112.6 359 112.6 359 120.6 349 120.6 thin fill=green
poly 361.4 112.6 371.4 112.6 371.4 120.6 361.4 120.6 thin fill=green
poly 373.8 112.6 383.8 112.6 383.8 120.6 373.8 120.6 thin fill=green
poly 386.2 112.6 396.2 112.6 396.2 120.6 386.2 120.6 thin fill=green
poly 398.6 112.6 408.6 112.6 408.6 120.6 398.6 120.6 thin fill=green
poly 411 112.6 421 112.6 421 120.6 411 120.6 thin fill=green
poly 423.4 112.6 433.4 112.6 433.4 120.6 423.4 120.6 thin fill=green
poly 287 101.6 297 101.6 297 109.6 287 109.6 thin fill=green
poly 299.4 101.6 309.4 101.6 309.4 109.6 299.4 109.6 thin fill=green
poly 311.8 101.6 321.8 101.6 321.8 109.6 311.8 109.6 thin fill=green
poly 324.2 101.6 334.2 101.6 334.2 109.6 324.2 109.6 thin fill=green
poly 336.6 101.6 346.6 101.6 346.6 109.6 336.6 109.6 thin fill=green
poly 349 101.6 359 101.6 359 109.6 349 109.6 thin fill=green
poly 361.4 101.6 371.4 101.6 371.4 109.6 361.4 109.6 thin fill=green
poly 373.8 101.6 383.8 101.6 383.8 109.6 373.8 109.6 thin fill=green
poly 386.2 101.6 396.2 101.6 396.2 109.6 386.2 109.6 thin fill=green
poly 398.6 101.6 408.6 101.6 408.6 109.6 398.6 109.6 thin fill=green
poly 411 101.6 421 101.6 421 109.6 411 109.6 thin fill=green
poly 423.4 101.6 433.4 101.6 433.4 109.6 423.4 109.6 thin fill=green
poly 287 90.6 297 90.6 297 98.6 287 98.6 thin fill=green
poly 299.4 90.6 309.4 90.6 309.4 98.6 299.4 98.6 thin fill=green
poly 311.8 90.6 321.8 90.6 321.8 98.6 311.8 98.6 thin fill=green
poly 324.2 90.6 334.2 90.6 334.2 98.6 324.2 98.6 thin fill=green
poly 336.6 90.6 346.6 90.6 346.6 98.6 336.6 98.6 thin fill=green
poly 349 90.6 359 90.6 359 98.6 349 98.6 thin fill=green
poly 361.4 90.6 371.4 90.6 371.4 98.6 361.4 98.6 thin fill=green
poly 373.8 90.6 383.8 90.6 383.8 98.6 373.8 98.6 thin fill=green
poly 386.2 90.6 396.2 90.6 396.2 98.6 386.2 98.6 thin fill=green
poly 398.6 90.6 408.6 90.6 408.6 98.6 398.6 98.6 thin fill=green
poly 411 90.6 421 90.6 421 98.6 411 98.6 thin fill=green
poly 423.4 90.6 433.4 90.6 433.4 98.6 423.4 98.6 thin fill=green
poly 287 79.6 297 79.6 297 87.6 287 87.6 thin fill=green
poly 299.4 79.6 309.4 79.6 309.4 87.6 299.4 87.6 thin fill=green
poly 311.8 79.6 321.8 79.6 321.8 87.6 311.8 87.6 thin fill=green
poly 324.2 79.6 334.2 79.6 334.2 87.6 324.2 87.6 thin fill=green
poly 336.6 79.6 346.6 79.6 346.6 87.6 336.6 87.6 thin fill=green
poly 349 79.6 359 79.6 359 87.6 349 87.6 thin fill=green
poly 361.4 79.6 371.4 79.6 371.4 87.6 361.4 87.6 thin fill=green
poly 373.8 79.6 383.8 79.6 383.8 87.6 373.8 87.6 thin fill=green
poly 386.2 79.6 396.2 79.6 396.2 87.6 386.2 87.6 thin fill=green
poly 398.6 79.6 408.6 79.6 408.6 87.6 398.6 87.6 thin fill=green
poly 411 79.6 421 79.6 421 87.6 411 87.6 thin fill=green
poly 423.4 79.6 433.4 79.6 433.4 87.6 423.4 87.6 thin fill=green
poly 287 68.6 297 68.6 297 76.6 287 76.6 thin fill=green
poly 299.4 68.6 309.4 68.6 309.4 76.6 299.4 76.6 thin fill=green
poly 311.8 68.6 321.8 68.6 321.8 76.6 311.8 76.6 thin fill=green
poly 324.2 68.6 334.2 68.6 334.2 76.6 324.2 76.6 thin fill=green
poly 336.6 68.6 346.6 68.6 346.6 76.6 336.6 76.6 thin fill=green
poly 349 68.6 359 68.6 359 76.6 349 76.6 thin fill=green
poly 361.4 68.6 371.4 68.6 371.4 76.6 361.4 76.6 thin fill=green
poly 373.8 68.6 383.8 68.6 383.8 76.6 373.8 76.6 thin fill=green
poly 386.2 68.6 396.2 68.6 396.2 76.6 386.2 76.6 thin fill=green
poly 398.6 68.6 408.6 68.6 408.6 76.6 398.6 76.6 thin fill=green
poly 411 68.6 421 68.6 421 76.6 411 76.6 thin fill=green
poly 423.4 68.6 433.4 68.6 433.4 76.6 423.4 76.6 thin fill=green
poly 286 30.6 434 30.6 434 50.6 286 50.6 thin fill=cream
text 360 38 "device memory" center size=7.2
arrow 175 44.6 279 44.6 navy
arrow 279 35.6 175 35.6 red
text 228 50 "data and kernel" center size=6.6
text 228 21 "results" center size=6.6
text 100 7 "sequential part" center size=7
text 360 7 "parallel floating-point part" center size=7
:::

**How it works.** The CPU runs the ordinary (sequential) part and sends the **floating-point kernel**, the part that repeats on large data, to the GPU. The CPU and the GPU must move the data between the main memory and the GPU memory, and this bus can become a bottleneck.

| | CPU | GPU |
|---|---|---|
| Aim | Low **latency**: finish one task fast | High **throughput**: finish many tasks together |
| Cores | Few and powerful | Many and simple |
| Cache | Large | Small |
| Energy | More energy for each instruction | Less energy for each instruction, about one tenth |

**Exascale** means 10^{18} flops. Four challenges were named for it: **energy and power, memory and storage, concurrency and locality,** and **system resiliency**. In the years around 2011 experts expected that only GPUs or similar accelerators could reach it, and the first exascale machines have in fact been built with CPUs and GPUs together.

## 1.2.3 Memory, storage and wide area networking

- **Memory technology:** DRAM chips grew from 16 Kb in 1976 to 64 Gb in 2011, about four times in every three years. The capacity grew fast, but the access time improved little. This difference between the processor speed and the memory speed is the **memory wall**.
- **Disks and storage:** disks grew from 260 MB in 1981 to 3 TB in 2011. **Flash memory and solid-state drives (SSD)** are much faster and can take 300,000 to 1 million write cycles per block, so they last for years.
- **System-area interconnects:** the nodes of a small cluster are joined by an Ethernet switch or a LAN. A **storage area network (SAN)** joins servers to disk arrays. A **network-attached storage (NAS)** joins client hosts directly to disk arrays.
- **Wide area networking:** Ethernet grew from 10 Mbps (1979) to 1 Gbps (1999) and 40 to 100 Gbps (2011). The network speed doubles each year, which is faster than Moore's law for processors. So it became natural to use many computers over the network.

## 1.2.4 Virtual machines and virtualization middleware

A conventional computer has **one operating system image**. The applications are tied to one hardware platform. A **virtual machine (VM)** removes this tie: it is a software copy of a computer that runs its own (guest) operating system. The software layer that creates and controls the VMs is the **virtual machine monitor (VMM)** or **hypervisor**.

:::fig Three VM architectures compared with a physical machine
type: draw
size: 460 146.4
text 56 134.4 "(a) Physical machine" center bold size=7.2
poly 8 7 104 7 104 27 8 27 thin fill=grey
text 56 14.6 "Hardware" center size=6.8
poly 8 29 104 29 104 49 8 49 thin fill=cream
text 56 36.6 "Operating system" center size=6.8
poly 8 51 104 51 104 71 8 71 thin fill=blue
text 56 58.6 "Application" center size=6.8
text 172 134.4 "(b) Native VM" center bold size=7.2
poly 124 7 220 7 220 27 124 27 thin fill=grey
text 172 14.6 "Hardware" center size=6.8
poly 124 29 220 29 220 49 124 49 thin fill=pink
text 172 36.6 "VMM (hypervisor)" center size=6.8
poly 124 51 220 51 220 71 124 71 thin fill=cream
text 172 58.6 "Guest OS" center size=6.8
poly 124 73 220 73 220 93 124 93 thin fill=blue
text 172 80.6 "Guest application" center size=6.8
text 288 134.4 "(c) Hosted VM" center bold size=7.2
poly 240 7 336 7 336 27 240 27 thin fill=grey
text 288 14.6 "Hardware" center size=6.8
poly 240 29 336 29 336 49 240 49 thin fill=lav
text 288 36.6 "Host OS" center size=6.8
poly 240 51 336 51 336 71 240 71 thin fill=pink
text 288 58.6 "VMM" center size=6.8
poly 240 73 336 73 336 93 240 93 thin fill=cream
text 288 80.6 "Guest OS" center size=6.8
poly 240 95 336 95 336 115 240 115 thin fill=blue
text 288 102.6 "Guest application" center size=6.8
text 404 134.4 "(d) Dual-mode VM" center bold size=7.2
poly 356 7 452 7 452 27 356 27 thin fill=grey
text 404 14.6 "Hardware" center size=6.8
poly 356 29 402 29 402 71 356 71 thin fill=lav
text 379 47.6 "Host OS" center size=6.6
poly 407 29 453 29 453 49 407 49 thin fill=pink
text 430 36.6 "VMM" center size=6.6
poly 407 51 453 51 453 71 407 71 thin fill=pink
text 430 58.7 "VMM part" center size=6.4
poly 356 73 452 73 452 93 356 93 thin fill=cream
text 404 80.6 "Guest OS" center size=6.8
poly 356 95 452 95 452 115 356 115 thin fill=blue
text 404 102.6 "Guest application" center size=6.6
:::

| Architecture | Description |
|---|---|
| **(a) Physical machine** | The OS runs directly on the hardware |
| **(b) Native VM (bare metal)** | The hypervisor runs on the bare hardware in privileged mode. The guest OS can be different from any host OS. Example: Xen, VMware ESX |
| **(c) Hosted VM** | The VMM runs as a program in the non-privileged mode over a host OS. The host OS need not be changed. Example: VMware Workstation, VirtualBox |
| **(d) Dual-mode VM** | A part of the VMM runs in the user mode and another part in the supervisor mode. The host OS may have to be changed a little |

**VM primitive operations.** The VMM gives the VM a complete abstraction of the hardware. Four low-level operations are possible:

:::fig The four primitive operations of a VM
type: draw
size: 460 115.4
text 56 103.4 "(a) Multiplexing" center bold size=7
poly 19 7 93 7 93 21 19 21 thin fill=grey
text 56 11.7 "Hardware" center size=6.4
poly 19 23 93 23 93 37 19 37 thin fill=pink
text 56 27.7 "VMM" center size=6.4
poly 20 40 54 40 54 60 20 60 thin fill=blue
text 37 47.7 "VM 1" center size=6.4
poly 58 40 92 40 92 60 58 60 thin fill=green
text 75 47.7 "VM 2" center size=6.4
text 168 103.4 "(b) Suspension" center bold size=7
poly 131 7 205 7 205 21 131 21 thin fill=grey
text 168 11.7 "Hardware" center size=6.4
poly 131 23 205 23 205 37 131 37 thin fill=pink
text 168 27.7 "VMM" center size=6.4
poly 151 42 185 42 185 62 151 62 thin fill=blue
text 168 49.7 "VM" center size=6.4
arrow 168 62 168 76 red
poly 137 78 199 78 199 94 137 94 thin fill=cream
text 168 83.6 "storage" center size=6.6
text 280 103.4 "(c) Provision" center bold size=7
poly 243 7 317 7 317 21 243 21 thin fill=grey
text 280 11.7 "Hardware" center size=6.4
poly 243 23 317 23 317 37 243 37 thin fill=pink
text 280 27.7 "VMM" center size=6.4
poly 263 42 297 42 297 62 263 62 thin fill=blue
text 280 49.7 "VM" center size=6.4
poly 249 78 311 78 311 94 249 94 thin fill=cream
text 280 83.6 "storage" center size=6.6
arrow 280 77 280 63 red
text 401 103.4 "(d) Life migration" center bold size=7
poly 345 7 397 7 397 21 345 21 thin fill=grey
text 371 11.8 "hardware 1" center size=6
poly 345 23 397 23 397 37 345 37 thin fill=pink
text 371 27.7 "VMM" center size=6.4
poly 354 42 388 42 388 62 354 62 thin fill=white
text 371 49.7 "VM" center size=6.4
poly 407 7 459 7 459 21 407 21 thin fill=grey
text 433 11.8 "hardware 2" center size=6
poly 407 23 459 23 459 37 407 37 thin fill=pink
text 433 27.7 "VMM" center size=6.4
poly 416 42 450 42 450 62 416 62 thin fill=blue
text 433 49.7 "VM" center size=6.4
arrow 388 52 415 52 red
:::

1. **Multiplexing:** several VMs share the hardware of one machine.
2. **Suspension:** a VM is stopped and its state is stored in stable storage.
3. **Provision (resume):** a suspended VM is started again on a new hardware platform.
4. **Life migration:** a running VM is moved from one platform to another.

**Benefit.** With these operations the work of several lightly used servers can be put on one server (**server consolidation**). The use of a server rises from about 5 to 15 percent to about 60 to 80 percent.

**Virtual infrastructure.** It is what connects the resources to the applications. The physical resources are mapped dynamically to the needs of each application. Costs fall and the system reacts quickly.

## 1.2.5 Data center virtualization for cloud computing

A cloud data center is built from **cheap commodity parts**: x86 servers, low-cost disks and Gigabit Ethernet. The price/performance ratio is more important than the raw speed.

- **Growth and cost.** A large data center has thousands of servers. About 30 percent of the total cost goes to servers and disks, 33 percent to the chiller (cooling), 18 percent to the UPS, 9 percent to the computer room air conditioning and the rest to power distribution, lighting and so on. So more than half of the cost is for power and cooling.
- **Low-cost design philosophy.** Expensive switches are replaced by commodity switches, and the **software** takes care of load balancing, fault tolerance and growth.
- **Convergence of technologies.** Cloud computing grew from four areas that came together: (1) **hardware virtualization and multicore chips**, (2) **utility and grid computing**, (3) **SOA, Web 2.0 and mashups**, and (4) **autonomic computing and data center automation**.

Science is now done in four ways: by experiment, by theory, by simulation and by **data-intensive science**. The last one needs tools for a flood of data, and clouds can give them.

# 1.3 System Models for Distributed and Cloud Computing

Distributed and cloud systems are built from a large number of autonomous nodes joined by SANs, LANs or WANs. They are classified in four groups: **clusters, P2P networks, computing grids and Internet clouds**.

| Feature | Cluster | P2P network | Grid | Cloud |
|---|---|---|---|---|
| **Architecture** | Nodes joined by SAN, LAN | Client machines joined by an overlay network | Clusters joined by high-speed WANs | Virtualized servers in data centers |
| **Control** | Homogeneous nodes, distributed control | Autonomous clients, free in and out | Central control by the grid owner | Dynamic provisioning of servers, storage and networks |
| **Applications** | HPC, search engines, web services | File sharing, content delivery, social networks | Distributed supercomputing, global problem solving | Web search, utility and outsourced computing |
| **Examples** | Google search engine, SunBlade, IBM Roadrunner | Gnutella, eMule, BitTorrent, Napster, Skype | TeraGrid, GriPhyN, UK EGEE, D-Grid | Google App Engine, AWS, Azure, IBM Blue Cloud |

## 1.3.1 Clusters of cooperative computers

A **computing cluster** consists of **whole computers that are joined together and work as one integrated resource**.

:::fig Architecture of a cluster
type: draw
size: 460 159
poly 65 92 395 92 395 112 65 112 thin fill=cream
text 230 99.3 "Interconnection network: SAN, LAN, InfiniBand" center bold size=7.4
line 95 92 95 76 navy
poly 63 41 127 41 127 75 63 75 thin fill=blue
text 95 59.8 "server 1" center size=7
text 95 51.2 "own OS" center size=7
line 175 92 175 76 navy
poly 143 41 207 41 207 75 143 75 thin fill=blue
text 175 59.8 "server 2" center size=7
text 175 51.2 "own OS" center size=7
line 255 92 255 76 navy
poly 223 41 287 41 287 75 223 75 thin fill=blue
text 255 59.8 "server 3" center size=7
text 255 51.2 "own OS" center size=7
line 365 92 365 76 navy
poly 333 41 397 41 397 75 333 75 thin fill=blue
text 365 59.8 "server n" center size=7
text 365 51.2 "own OS" center size=7
dot 302 58
dot 310 58
dot 318 58
poly 362 130 448 130 448 150 362 150 thin fill=green
text 405 137.4 "VPN gateway" center size=7.2
line 372 130 372 112 navy
poly 288.0 140 287.7 141.4 286.7 142.7 285.2 144 283.0 145.3 280.2 146.5 276.9 147.6 273.1 148.7 268.8 149.7 264.1 150.5 259.0 151.3 253.6 151.9 247.9 152.4 242.1 152.7 236.1 152.9 230.0 153 223.9 152.9 217.9 152.7 212.1 152.4 206.4 151.9 201.0 151.3 195.9 150.5 191.2 149.7 186.9 148.7 183.1 147.6 179.8 146.5 177.0 145.3 174.8 144 173.3 142.7 172.3 141.4 172.0 140 172.3 138.6 173.3 137.3 174.8 136 177.0 134.7 179.8 133.5 183.1 132.4 186.9 131.3 191.2 130.3 195.9 129.5 201.0 128.7 206.4 128.1 212.1 127.6 217.9 127.3 223.9 127.1 230.0 127 236.1 127.1 242.1 127.3 247.9 127.6 253.6 128.1 259.0 128.7 264.1 129.5 268.8 130.3 273.1 131.3 276.9 132.4 280.2 133.5 283.0 134.7 285.2 136 286.7 137.3 287.7 138.6 thin fill=lav
text 230 134.4 "Internet" center bold size=7.4
line 288 140 362 140 navy
poly 75 7 185 7 185 25 75 25 thin fill=grey
text 130 13.5 "disk array" center size=7
line 130 25 130 41 thin
poly 255 7 365 7 365 25 255 25 thin fill=grey
text 310 13.5 "shared I/O devices" center size=7
line 310 25 310 41 thin
text 44 135.4 "one entry point" left size=7
text 44 126.4 "for the users" left size=7
:::

**Cluster architecture.** The servers are joined by a fast interconnection network: SAN (for example Myrinet), LAN (Ethernet) or InfiniBand. Larger clusters use many levels of switches. The cluster is connected to the Internet through a **VPN gateway**, whose IP address locates the cluster. Each node has its own OS, so there are many OS images.

**Single-system image (SSI).** An ideal cluster should **look like one computer** to its user. SSI is an illusion, created by software or hardware, that presents a collection of resources as one powerful resource. A cluster without SSI is only a collection of separate computers.

**Hardware, software and middleware support.** A cluster for HPC, a **massively parallel processor (MPP)**, needs: the nodes (PCs, workstations, servers or SMPs), communication software such as **PVM or MPI**, and a network card in every node. Most clusters run **Linux**. Special **middleware** is needed for SSI and for **high availability (HA)**. Distributed shared memory (DSM) can let all the nodes share data.

**Major cluster design issues:**

| Feature | What is needed |
|---|---|
| Availability and support | Hardware and software for sustained HA: failover, failback, checkpointing, rollback recovery |
| Hardware fault tolerance | Automated failure management, so that no single point of failure remains |
| Single-system image | SSI at the functional level through hardware, middleware or OS extension |
| Efficient communication | Less message-passing overhead: fast sockets, active messages, enhanced MPI library |
| Cluster-wide job management | A global job management system with good scheduling and monitoring |
| Dynamic load balancing | Process migration and job replication |
| Scalability and programmability | Adding servers, or clusters to a grid, when the load or the data grows |

## 1.3.2 Grid computing infrastructures

A **computing grid** is an infrastructure that joins computers, software, middleware, special instruments, people and sensors over LAN, WAN or the Internet, at a regional, national or global level. Companies or organizations present the grid as an **integrated computing utility**, as an electric power grid does with electricity.

- **How it differs from a cluster:** the nodes of a grid are **geographically distributed** and **heterogeneous**, and belong to different owners. The nodes of a cluster are near each other and mostly alike.
- **Grid families:** (1) **computational or data grids**, mostly built nationally for science, and (2) **P2P grids**. The users see the grid as a large virtual computer; to do so, an agreement is needed on security and sharing rules (a **virtual organization**).

## 1.3.3 Peer-to-peer network families

In a client-server system all the clients depend on a central server. In a **peer-to-peer (P2P) network** every node acts **both as a client and as a server**. No central coordination and no central database is needed, and no peer knows the entire system. Peers join and leave freely.

:::fig An overlay network is a virtual network over the physical one
type: draw
size: 460 153
poly 20 21.6 60 59.6 440 59.6 400 21.6 thin fill=grey
poly 20 89.6 60 137.6 440 137.6 400 89.6 thin fill=white
text 444 37 "" left size=7.2
line 90 48.6 90 105.6 dash
line 160 38.6 160 91.6 dash
line 230 54.6 230 117.6 dash
line 300 40.6 300 95.6 dash
line 380 52.6 380 111.6 dash
line 90 113.6 160 99.6 navy
line 160 99.6 230 125.6 navy
line 230 125.6 300 103.6 navy
line 300 103.6 380 119.6 navy
line 90 113.6 230 125.6 navy
line 230 125.6 380 119.6 navy
line 160 99.6 300 103.6 navy
poly 78 35.6 102 35.6 102 47.6 78 47.6 thin fill=blue
text 90 39.3 "PC" center size=6.4
poly 148 25.6 172 25.6 172 37.6 148 37.6 thin fill=blue
text 160 29.3 "PC" center size=6.4
poly 218 41.6 242 41.6 242 53.6 218 53.6 thin fill=blue
text 230 45.3 "PC" center size=6.4
poly 288 27.6 312 27.6 312 39.6 288 39.6 thin fill=blue
text 300 31.3 "PC" center size=6.4
poly 368 39.6 392 39.6 392 51.6 368 51.6 thin fill=blue
text 380 43.3 "PC" center size=6.4
circle 90 113.6 8 thin fill=pink
text 90 108.6 "A" center bold size=6.8
circle 160 99.6 8 thin fill=pink
text 160 94.6 "B" center bold size=6.8
circle 230 125.6 8 thin fill=pink
text 230 120.6 "C" center bold size=6.8
circle 300 103.6 8 thin fill=pink
text 300 98.6 "D" center bold size=6.8
circle 380 119.6 8 thin fill=pink
text 380 114.6 "E" center bold size=6.8
text 62 141 "overlay network (peer IDs, logical links)" left bold size=7.2
text 210 7 "physical IP network" center bold size=7.2
:::

**Overlay network.** The data items or files are distributed in the participating peers. Based on the communication need, the peer IDs form an overlay network at the logical level. It is a **virtual network** made by mapping each physical machine to its ID. When a new peer joins, its ID is added as a node; when a peer leaves, its ID is removed. There are two types:

- **Unstructured overlay:** a random graph. There is no fixed route, so a query is **flooded** to all. The traffic is high and the result is not certain.
- **Structured overlay:** it follows a fixed topology and rules for adding and removing nodes. Routing mechanisms such as a **distributed hash table (DHT)** find a file quickly.

**P2P application families:**

| Family | Examples |
|---|---|
| Distributed file sharing | Gnutella, Napster, eMule, BitTorrent |
| Collaboration platforms | Skype, ICQ, multiplayer games |
| Distributed P2P computing | SETI@home, Genome@home |
| P2P platforms | JXTA, .NET, FightAIDS@Home |

**Challenges of P2P computing:** different hardware, software and networks of the peers; scaling with the load; data location and **network proximity**; routing; load balancing; **trust, security and privacy** among strangers, because a peer may send a virus or break the copyright. Because there is no central server, there is no single point of failure: this is a strong advantage. A P2P network, however, is difficult to manage.

## 1.3.4 Cloud computing over the Internet

**Definition.** A **cloud** is a pool of virtualized computer resources. It can host different workloads, from batch jobs in the background to interactive applications. The workloads can be deployed and scaled out quickly through the rapid provisioning of virtual machines. The cloud supports redundant, self-recovering, highly scalable programming models.

The idea is simple: **move the desktop computing to a service-oriented platform** with server clusters and large databases in data centers. The user needs no own server, pays only for what is used, and sees an elastic platform that grows and shrinks.

:::fig The three cloud service models
type: draw
size: 460 146.4
poly 75 99 245 99 245 127 75 127 thin fill=blue
text 160 110.1 "SaaS: software" center bold size=8
arrow 330 113 248 113 navy
text 336 107.8 "users of applications" left size=7.4
poly 60 65 260 65 260 93 60 93 thin fill=green
text 160 76.1 "PaaS: platform" center bold size=8
arrow 330 79 263 79 navy
text 336 73.8 "developers" left size=7.4
poly 45 31 275 31 275 59 45 59 thin fill=cream
text 160 42.1 "IaaS: infrastructure" center bold size=8
arrow 330 45 278 45 navy
text 336 39.8 "system administrators" left size=7.4
poly 30 7 290 7 290 27 30 27 thin fill=grey
text 160 14.4 "virtualized servers, storage, network" center size=7.2
text 160 134.4 "the user controls less, the provider does more" center size=7
text 44 110.4 "e.g. Gmail" center size=6.8
text 28 76.4 "e.g. App Engine" center size=6.8
text 18 42.4 "e.g. EC2" center size=6.8
:::

| Model | What the user gets | What the user controls | Examples |
|---|---|---|---|
| **IaaS** (infrastructure as a service) | Servers, storage, networks and data center fabric | The OS and the applications, not the cloud hardware | Amazon EC2 and S3 |
| **PaaS** (platform as a service) | A virtualized platform: OS, libraries, databases, tools | The own applications | Google App Engine, Microsoft Azure |
| **SaaS** (software as a service) | Software in the browser for thousands of customers | Only the use and some settings | Gmail, Salesforce CRM |

**Deployment:** clouds are **private, public, managed and hybrid**. The responsibility for security is shared between the provider, the consumer and the third party, and it is different in each model.

**Eight reasons to use the cloud for upgraded Internet applications:** (1) a location with protected space and better energy efficiency; (2) sharing of the peak load among many users, which raises the use of the resources; (3) separation of the maintenance of the infrastructure from the development of applications; (4) lower cost than traditional computing; (5) easy programming and application development; (6) service and data discovery, and content distribution; (7) privacy, security, copyright and reliability solutions; (8) service agreements, business models and pricing policies.

# 1.4 Software Environments for Distributed Systems and Clouds

## 1.4.1 Service-oriented architecture (SOA)

In grids and web services, Java and CORBA, an entity is respectively a **service, a Java object and a CORBA distributed object**. All of them are built on the seven-layer OSI model. On top of it there is a base software environment, and on top of that are layers for distributed computing.

:::fig Layered architecture for web services, Java and CORBA
type: draw
size: 460 151
poly 111 127 349 127 349 145 111 145 thin fill=blue
text 230 133.5 "Application specific services" center size=7
poly 111 107 349 107 349 125 111 125 thin fill=lav
text 230 113.5 "Service management, discovery, security" center size=7
poly 111 87 189 87 189 105 111 105 thin fill=cream
text 150 93.5 "WSDL" center size=7
poly 191 87 269 87 269 105 191 105 thin fill=cream
text 230 93.5 "Java interface" center size=7
poly 271 87 349 87 349 105 271 105 thin fill=cream
text 310 93.5 "CORBA IDL" center size=7
poly 111 67 189 67 189 85 111 85 thin fill=green
text 150 73.5 "SOAP" center size=7
poly 191 67 269 67 269 85 191 85 thin fill=green
text 230 73.5 "RMI" center size=7
poly 271 67 349 67 349 85 271 85 thin fill=green
text 310 73.5 "IIOP" center size=7
poly 111 47 349 47 349 65 111 65 thin fill=pink
text 230 53.5 "Message system: routing, fault tolerance (JMS)" center size=7
poly 111 27 349 27 349 45 111 45 thin fill=grey
text 230 33.5 "Base hosting environment (Java, .NET, Apache)" center size=7
poly 111 7 349 7 349 25 111 25 thin fill=grey
text 230 13.5 "Protocols: HTTP, FTP, DNS over TCP/UDP and IP" center size=7
text 104 130.4 "top" right size=6.8
text 356 90.4 "interface" left size=7
text 356 70.4 "communication" left size=7
text 104 90.4 "describe" right size=7
text 104 70.4 "transport" right size=7
:::

**Layered architecture for web services and grids.** The interface of an entity is described by **WSDL** (web services), a **Java method** or a **CORBA IDL**. The interfaces are joined with communication systems: **SOAP, RMI and IIOP**. These work over message systems that give routing and fault tolerance, for example WebSphere MQ or the Java Message Service (JMS). Security, entity discovery and management services are also present at different layers.

**Web services and REST.** Two ways of building loosely coupled systems are in use:

| Point | Web services (WS-*) | REST |
|---|---|---|
| Idea | All the aspects of the service and its environment are **fully specified** | **Simplicity**: most problems are left to the application |
| Message | SOAP with XML headers that carry much information | The message body carries all; the header is minimal |
| Use | Needs strict agreement, hard to implement in full | Fits fast-changing technology and mashups (XML over HTTP) |

In REST the entity is called a **resource**, and it is identified by a URI.

**The evolution of SOA.** SOA now covers grids, clouds, grids of clouds, clouds of grids and the interclouds. Sensors (**SS, sensor service**) collect raw data. The raw data passes through **filter services** (fs) in many clouds, and becomes step by step **data → information → knowledge → wisdom**. In the end people take intelligent decisions in a portal.

**Grids versus clouds.** The boundary between them has become thin. A grid system uses **static** resources, while a cloud uses **elastic** resources. Some people think the main difference lies in the dynamic resource allocation based on virtualization and autonomic computing. One may build a grid out of several clouds; it can do better than a single cloud because it supports negotiated resource allocation.

## 1.4.2 Trends toward distributed operating systems

The computers of most distributed systems are loosely coupled, and each runs its own OS. To promote resource sharing and fast communication, a **distributed OS** that manages all resources coherently is better. A distributed OS can be built in three ways: (1) a network OS over many OS platforms, with the lowest transparency; (2) middleware for limited sharing (such as **MOSIX2** for Linux clusters); (3) a truly distributed OS with higher transparency.

| Point | Amoeba | DCE | MOSIX2 |
|---|---|---|---|
| Made by | Vrije University, Amsterdam | Open Software Foundation (OSF/1) | Hebrew University |
| Type | New **microkernel** system | **Middleware** on top of UNIX, VMS, Windows | Extension of **Linux** |
| Main idea | Processor pool, workstations and file servers look like one system | RPC, threads, security and file service on existing OSs | A virtualization layer gives a partial SSI, with process migration among the nodes |

**Transparency in programming environments.** In future clouds the user data, the applications, the OS and the hardware are separated into **four levels**. The data is owned by the users, independent of the applications. The OS gives clear interfaces; the applications use standard APIs. So the user can change the OS over the same hardware and use any application on any device.

## 1.4.3 Parallel and distributed programming models

| Model | Description | Main features |
|---|---|---|
| **MPI** (Message-Passing Interface) | A library of subprograms that can be called from C or FORTRAN to write parallel programs on a distributed system | Synchronous or asynchronous point-to-point and collective communication, I/O operations |
| **MapReduce** | A web programming model by Google for data processing on large clusters over large data sets | **Map** generates intermediate key/value pairs, and **Reduce** merges all the values with the same key |
| **Hadoop** | An open-source library to write and run large user applications over vast data sets | Economical, efficient, reliable and scalable; has an open MapReduce and a distributed file system (HDFS) |
| **OGSA** | The Open Grid Services Architecture, a common standard for public use of grid services | Distributed execution environment, PKI security, trust management |
| **Globus Toolkit (GT4)** | A middleware library by Argonne National Lab and USC | Resource allocation, discovery and security in grid environments |

:::note Example 1 (Map and Reduce in one minute)
**Question.** Count how often each word comes in "star notes star" and "notes free".

**Solution.** **Map** gives one pair for every word: (star, 1), (notes, 1), (star, 1) from the first line and (notes, 1), (free, 1) from the second. The pairs with the same key are brought together: star: 1, 1; notes: 1, 1; free: 1. **Reduce** adds the values: **star 2, notes 2, free 1**. The lines can be on different machines, so the work is done in parallel. Module 5 explains the details.
:::

# 1.5 Performance, Security and Energy Efficiency

## 1.5.1 Performance metrics and scalability analysis

**Performance metrics.** Speed of a CPU in **MIPS** and network bandwidth in **Mbps** are used for a rough estimate. For a system we use **Tflops, TPS** (transactions per second), **job response time, network latency, system availability, dependability and security**.

**Dimensions of scalability.** A system is scalable if it can grow (or shrink) without losing its performance.

| Dimension | Meaning |
|---|---|
| **Size scalability** | Higher performance or more functions by increasing the **machine size**: processors, cache, memory, storage, I/O channels |
| **Software scalability** | Upgrades of the OS or compilers, new libraries, new application software still work on a large system |
| **Application scalability** | The **problem size** grows with the machine size, so the efficiency stays high |
| **Technology scalability** | The system adapts to new building technologies: generation (time), space (packaging, energy) and heterogeneity (parts from different vendors) |

**Scalability and the number of OS images.** SMP and NUMA machines have one OS image and scale only to hundreds of processors. A cluster has many OS images and scales to thousands of nodes. Grids, P2P networks and clouds have the most OS images and scale to millions of cores.

**Amdahl's law.** Suppose a program takes T minutes on one processor. A fraction α must be executed **sequentially**, and the rest (1 − α) can be done in parallel by n processors. Then the time on n processors is αT + (1 − α)T/n. The speedup is

**S = T / [αT + (1 − α)T/n] = 1 / [α + (1 − α)/n]**

The largest speedup n is possible only if α = 0. When n grows without limit, S comes near to **1/α**. So the sequential part is the **bottleneck**: a program with α = 0.25 can never run more than 4 times faster, however many processors we use. The **efficiency** is E = S/n.

:::fig Amdahl’s law: the sequential part limits the speedup
type: draw
size: 460 157
arrow 40 21.6 420 21.6 thin
arrow 40 21.6 40 149.6 thin
text 420 7 "number of processors n" right size=7
text 46 145 "speedup S" left size=7
pline 43.4 27 46.8 31.9 50.2 36.3 53.6 40.4 57.0 44.1 60.4 47.5 63.8 50.7 67.2 53.6 70.6 56.3 74.0 58.8 77.4 61.2 80.8 63.4 84.2 65.5 87.6 67.4 91.0 69.2 94.4 71 97.8 72.6 101.2 74.1 104.6 75.6 108.0 77 111.4 78.3 114.8 79.6 118.2 80.7 121.6 81.9 125.0 83 128.4 84 131.8 85 135.2 85.9 138.6 86.9 142.0 87.7 145.4 88.6 148.8 89.4 152.2 90.1 155.6 90.9 159.0 91.6 162.4 92.3 165.8 93 169.2 93.6 172.6 94.2 176.0 94.8 179.4 95.4 182.8 96 186.2 96.5 189.6 97 193.0 97.5 196.4 98 199.8 98.5 203.2 99 206.6 99.4 210.0 99.9 213.4 100.3 216.8 100.7 220.2 101.1 223.6 101.5 227.0 101.9 230.4 102.2 233.8 102.6 237.2 103 240.6 103.3 244.0 103.6 247.4 104 250.8 104.3 254.2 104.6 257.6 104.9 261.0 105.2 264.4 105.5 267.8 105.7 271.2 106 274.6 106.3 278.0 106.5 281.4 106.8 284.8 107.1 288.2 107.3 291.6 107.5 295.0 107.8 298.4 108 301.8 108.2 305.2 108.4 308.6 108.7 312.0 108.9 315.4 109.1 318.8 109.3 322.2 109.5 325.6 109.7 329.0 109.9 332.4 110.1 335.8 110.2 339.2 110.4 342.6 110.6 346.0 110.8 349.4 110.9 352.8 111.1 356.2 111.3 359.6 111.4 363.0 111.6 366.4 111.8 369.8 111.9 373.2 112.1 376.6 112.2 380.0 112.4 383.4 112.5 386.8 112.6 390.2 112.8 393.6 112.9 397.0 113.1 400.4 113.2 403.8 113.3 407.2 113.4 navy
text 403.2 115.8 "sequential part 5%, limit 20" right size=7
pline 43.4 27 46.8 31.4 50.2 35.1 53.6 38.2 57.0 40.9 60.4 43.2 63.8 45.2 67.2 47 70.6 48.6 74.0 50 77.4 51.3 80.8 52.5 84.2 53.5 87.6 54.5 91.0 55.4 94.4 56.2 97.8 56.9 101.2 57.6 104.6 58.2 108.0 58.8 111.4 59.4 114.8 59.9 118.2 60.4 121.6 60.9 125.0 61.3 128.4 61.7 131.8 62.1 135.2 62.5 138.6 62.8 142.0 63.1 145.4 63.5 148.8 63.7 152.2 64 155.6 64.3 159.0 64.6 162.4 64.8 165.8 65 169.2 65.3 172.6 65.5 176.0 65.7 179.4 65.9 182.8 66.1 186.2 66.3 189.6 66.4 193.0 66.6 196.4 66.8 199.8 66.9 203.2 67.1 206.6 67.2 210.0 67.4 213.4 67.5 216.8 67.6 220.2 67.8 223.6 67.9 227.0 68 230.4 68.1 233.8 68.2 237.2 68.3 240.6 68.5 244.0 68.6 247.4 68.7 250.8 68.8 254.2 68.8 257.6 68.9 261.0 69 264.4 69.1 267.8 69.2 271.2 69.3 274.6 69.4 278.0 69.4 281.4 69.5 284.8 69.6 288.2 69.7 291.6 69.7 295.0 69.8 298.4 69.9 301.8 69.9 305.2 70 308.6 70.1 312.0 70.1 315.4 70.2 318.8 70.3 322.2 70.3 325.6 70.4 329.0 70.4 332.4 70.5 335.8 70.5 339.2 70.6 342.6 70.6 346.0 70.7 349.4 70.7 352.8 70.8 356.2 70.8 359.6 70.9 363.0 70.9 366.4 71 369.8 71 373.2 71.1 376.6 71.1 380.0 71.1 383.4 71.2 386.8 71.2 390.2 71.3 393.6 71.3 397.0 71.3 400.4 71.4 403.8 71.4 407.2 71.4 red
text 403.2 73.8 "10%, limit 10" right size=7
pline 43.4 27 46.8 30.2 50.2 32.4 53.6 33.9 57.0 35.1 60.4 36 63.8 36.7 67.2 37.3 70.6 37.8 74.0 38.2 77.4 38.6 80.8 38.9 84.2 39.1 87.6 39.4 91.0 39.6 94.4 39.8 97.8 40 101.2 40.1 104.6 40.3 108.0 40.4 111.4 40.5 114.8 40.6 118.2 40.7 121.6 40.8 125.0 40.9 128.4 41 131.8 41 135.2 41.1 138.6 41.2 142.0 41.2 145.4 41.3 148.8 41.3 152.2 41.4 155.6 41.4 159.0 41.5 162.4 41.5 165.8 41.6 169.2 41.6 172.6 41.7 176.0 41.7 179.4 41.7 182.8 41.8 186.2 41.8 189.6 41.8 193.0 41.8 196.4 41.9 199.8 41.9 203.2 41.9 206.6 42 210.0 42 213.4 42 216.8 42 220.2 42 223.6 42.1 227.0 42.1 230.4 42.1 233.8 42.1 237.2 42.1 240.6 42.2 244.0 42.2 247.4 42.2 250.8 42.2 254.2 42.2 257.6 42.2 261.0 42.2 264.4 42.3 267.8 42.3 271.2 42.3 274.6 42.3 278.0 42.3 281.4 42.3 284.8 42.3 288.2 42.3 291.6 42.4 295.0 42.4 298.4 42.4 301.8 42.4 305.2 42.4 308.6 42.4 312.0 42.4 315.4 42.4 318.8 42.4 322.2 42.4 325.6 42.5 329.0 42.5 332.4 42.5 335.8 42.5 339.2 42.5 342.6 42.5 346.0 42.5 349.4 42.5 352.8 42.5 356.2 42.5 359.6 42.5 363.0 42.5 366.4 42.5 369.8 42.6 373.2 42.6 376.6 42.6 380.0 42.6 383.4 42.6 386.8 42.6 390.2 42.6 393.6 42.6 397.0 42.6 400.4 42.6 403.8 42.6 407.2 42.6 green
text 403.2 45 "25%, limit 4" right size=7
line 43.4 19.6 43.4 23.6 thin
text 43.4 9 "1" center size=6.6
line 125 19.6 125 23.6 thin
text 125 9 "25" center size=6.6
line 210 19.6 210 23.6 thin
text 210 9 "50" center size=6.6
line 295 19.6 295 23.6 thin
text 295 9 "75" center size=6.6
line 380 19.6 380 23.6 thin
text 380 25 "100" center size=6.6
line 38 48.6 42 48.6 thin
text 35 43.5 "5" right size=6.6
line 38 75.6 42 75.6 thin
text 35 70.5 "10" right size=6.6
line 38 102.6 42 102.6 thin
text 35 97.5 "15" right size=6.6
line 38 129.6 42 129.6 thin
text 35 124.5 "20" right size=6.6
:::

**Problem with a fixed workload.** In Amdahl's law the same problem is solved by more processors (**fixed-workload speedup**). Then E = 1/[αn + 1 − α] becomes very low for a large cluster, and most of the servers stay idle.

**Gustafson's law.** To get a high efficiency, the **problem size must be scaled** to match the cluster. Let the original work be W, and let the scaled work be W' = αW + (1 − α)nW: only the parallel part grows n times. The scaled-workload speedup is

**S' = W'/W = α + (1 − α)n,** and the efficiency is **E' = S'/n = α/n + (1 − α)**

:::note Example 2 (Amdahl and Gustafson)
**Question.** A program has a sequential part of 20 percent. It runs on a cluster of 100 processors. Find the speedup and the efficiency (a) for a fixed workload, (b) for a scaled workload.

**Solution.** α = 0.2, n = 100.

**(a) Amdahl:** S = 1/(0.2 + 0.8/100) = 1/0.208 = **4.81**. E = 4.81/100 = **4.8 percent**. The limit for any n is 1/0.2 = 5.

**(b) Gustafson:** S' = 0.2 + 0.8 × 100 = **80.2**. E' = 80.2/100 = **80.2 percent**.

So use Amdahl's law for a fixed problem, and Gustafson's law when the problem grows with the machine.
:::

## 1.5.2 Fault tolerance and system availability

A system is **highly available (HA)** if it has a long mean time to failure (MTTF) and a short mean time to repair (MTTR):

**System availability = MTTF / (MTTF + MTTR)**

**MTTF** is the average time the system works normally before a failure. **MTTR** is the average time to repair it and bring it back. The system fails if any part that all others depend on fails. Such a part is a **single point of failure**. The rule of design: use **redundant** hardware, and give software reliability and a design that allows repair during operation.

As a distributed system grows, the chance that some part fails grows too. An SMP or a centralized machine has low availability beyond a certain size because of its single OS. A cluster has high availability with **failover** and scales well. Grids, clouds and P2P networks are larger, and failures are isolated to parts; P2P networks have low availability because the clients come and go.

:::note Example 3 (Availability)
**Question.** A server works for 2,000 hours on average before it fails, and the repair takes 4 hours. Find the availability and the downtime in a year of 8,760 hours. What changes if the repair needs only 30 minutes?

**Solution.** Availability = 2000/(2000 + 4) = 0.9980 = **99.80 percent**. Downtime = 8760 × 0.001996 = **17.5 hours** per year.

With MTTR = 0.5 h: availability = 2000/2000.5 = **99.975 percent**, downtime = **2.19 hours** per year. A short repair time helps as much as a long time between failures.
:::

## 1.5.3 Network threats and data integrity

**Threats to systems and networks.** Attacks cause four kinds of loss:

| Loss | Typical attacks |
|---|---|
| **Confidentiality** (information leakage) | Eavesdropping, traffic analysis, EM interception, media scavenging |
| **Integrity** (data is changed) | Penetration attacks: masquerade, bypassing controls, authorization violation; planting: Trojan horse, trapdoor, service spoofing |
| **Availability** (denial of service) | DoS and distributed DoS, Trojan horse |
| **Authentication** (illegitimate use) | Resource exhaustion, integrity violation, replay, theft of a password |

**Security responsibilities.** The three requirements are **confidentiality, integrity and availability (CIA)**. In **SaaS** the provider takes care of all security functions. In **IaaS** the provider protects mostly the availability and the hypervisor, and the user has to take care of the confidentiality and integrity. In **PaaS** the provider cares for integrity and availability, and the user for confidentiality.

**Copyright protection.** **Collusive piracy** is the main source of copyright violation in P2P networks: paid clients (colluders) share the files illegally with unpaid clients (pirates). A proactive method poisons the pirates with damaged file pieces, while honest clients get the correct pieces. Reputation systems help to find the peers who break the rules.

**System defense technologies.** Three generations are known:

1. **Prevention:** tools to avoid intrusion, such as access control, encryption (cryptography), trusted systems.
2. **Detection:** the intruder came in, so firewalls, **intrusion detection systems (IDS)**, PKI and reputation systems find the attack.
3. **Intelligent response:** the system reacts to the attack, limits the damage and repairs itself.

**Data protection infrastructure.** Trust negotiation, worm containment and DDoS defense over overlay networks are needed for web and cloud services.

## 1.5.4 Energy efficiency in distributed computing

HPC and HTC systems use a large amount of electricity and need still more for cooling. High temperature also reduces the reliability of the chips.

**Energy used by unused servers.** About **15 percent of the servers of a company are left on without being used**. A server that does nothing still takes more than half of its full power. Worldwide this wastes billions of dollars and puts millions of tons of carbon dioxide into the air. IT departments must first find these servers.

**Reducing energy in active servers.** It can be done at four operational layers.

:::fig Four layers where energy can be saved
type: draw
size: 460 113
poly 55 85 245 85 245 107 55 107 thin fill=blue
text 150 93.3 "Application layer" center bold size=7.6
arrow 252 96 282 96 navy
text 288 90.8 "energy-aware programs" left size=7.4
poly 55 59 245 59 245 81 55 81 thin fill=green
text 150 67.3 "Middleware layer" center bold size=7.6
arrow 252 70 282 70 navy
text 288 64.8 "energy-aware scheduling" left size=7.4
poly 55 33 245 33 245 55 55 55 thin fill=cream
text 150 41.3 "Resource layer" center bold size=7.6
arrow 252 44 282 44 navy
text 288 38.8 "DPM and DVFS" left size=7.4
poly 55 7 245 7 245 29 55 29 thin fill=pink
text 150 15.3 "Network layer" center bold size=7.6
arrow 252 18 282 18 navy
text 288 12.8 "energy-efficient routing" left size=7.4
:::

| Layer | How the energy is reduced |
|---|---|
| **Application layer** | Write energy-aware applications. The designer must balance performance and energy, because the number of instructions and storage operations decides the energy |
| **Middleware layer** | The bridge between application and resources. Energy-aware scheduling of tasks: put the jobs on few servers and switch the others off |
| **Resource layer** | The compute nodes and the storage. **DPM** (dynamic power management) switches idle parts to lower-power states. **DVFS** lowers the voltage and the frequency |
| **Network layer** | Routing and switching. New energy-efficient routing algorithms and a model of the energy used by the network are needed |

**DVFS (dynamic voltage and frequency scaling).** The energy used in a CMOS circuit depends on the voltage and the frequency:

**E = C_{eff} f v^{2} t** and **f = K (v − v_{t})^{2} / v**

Here v is the supply voltage, C_{eff} the effective switching capacity, K a technology factor, v_{t} the threshold voltage, t the execution time and f the clock frequency. When v is reduced, the energy falls with the square of v. The processor becomes slower, but if the task has **slack time** before its deadline, this does no harm.

:::note Example 4 (DVFS)
**Question.** A task needs 2 seconds at 1.2 V and 2 GHz. The deadline is 3 seconds. The processor can also run at 1.0 V and 1.4 GHz. Compare the energy.

**Solution.** The number of cycles is the same: 2 × 2 × 10^{9} = 4 × 10^{9}. At 1.4 GHz the time is 4/1.4 = **2.86 s**, which is before the deadline.

Energy is proportional to f t v^{2}, and f t is the same number of cycles. So the ratio is (1.0/1.2)^{2} = **0.694**. The task uses about **31 percent less energy** and is still in time.
:::

:::note Common mistakes in this module
- Writing that HPC and HTC are the same. HPC aims at the speed of one large job; HTC aims at the number of jobs finished.
- Treating a grid and a cluster as one thing. A cluster has similar nodes at one place; a grid joins different systems of different owners over a WAN.
- Forgetting that in P2P every node is a client and a server at the same time.
- Using Amdahl's law for a problem that grows with the machine. Then Gustafson's law is the right one.
- Writing α for the parallel part. In both laws α is the sequential part.
- Saying that the host OS is needed in every type of VM. A native (bare-metal) hypervisor has no host OS.
- Leaving out the units in availability problems. MTTF and MTTR must be in the same unit.
- Thinking that an idle server uses no power. It takes more than half of its full power.
:::

# 1.6 Practice (with answers)

:::panel
1. α = 0.1 and n = 10. What is the speedup by Amdahl's law? **Answer:** 1/(0.1 + 0.09) = 5.26
2. What is the highest possible speedup if 5 percent of a program is sequential? **Answer:** 1/0.05 = 20
3. α = 0.1 and n = 10 with a scaled workload. What is the speedup? **Answer:** 0.1 + 0.9 × 10 = 9.1
4. MTTF = 495 h and MTTR = 5 h. What is the availability? **Answer:** 99 percent
5. In which VM architecture does the VMM run over a host OS? **Answer:** Hosted VM
6. Which multithreading design issues instructions from different threads in the same cycle? **Answer:** SMT
7. Gmail is an example of which service model? **Answer:** SaaS
8. Which P2P overlay uses flooding to search? **Answer:** The unstructured overlay
9. Name the three Cs of a cyber-physical system. **Answer:** Computation, communication and control
10. The voltage is reduced to 0.8 of its value for the same number of cycles. What part of the energy is used? **Answer:** 0.64
:::

# Quick Revision

:::panel
- Five generations of platforms: mainframe, minicomputer, PC, portable, HPC/HTC systems.
- HPC = raw speed (flops). HTC = number of tasks finished per unit of time.
- Parallelism: bit, instruction, data, task and job level.
- Hype cycle: trigger, peak, trough, slope, plateau.
- VM architectures: physical, native (bare metal), hosted, dual mode. VM operations: multiplex, suspend, provision, migrate.
- Four system models: cluster, P2P network, grid, cloud.
- SSI: a cluster looks like one computer. Design issues: availability, fault tolerance, communication, job management, load balancing, scalability.
- Overlay: unstructured (flooding) and structured (DHT).
- IaaS = hardware, PaaS = platform, SaaS = software.
- SOA: WSDL, SOAP, UDDI for web services; REST is simpler. Programming: MPI, MapReduce, Hadoop, OGSA, Globus.
- Amdahl: S = 1/[α + (1 − α)/n], limit 1/α. Gustafson: S' = α + (1 − α)n.
- Availability = MTTF/(MTTF + MTTR). Avoid a single point of failure.
- Energy layers: application, middleware, resource, network. DVFS: energy is proportional to v^{2}.
:::

# 1.7 Important Exam Questions

:::panel
1. Explain the evolution of computing platforms and the difference between HPC and HTC systems.
2. Distinguish between centralized, parallel, distributed and cloud computing.
3. Explain the degrees of parallelism and the applications of high-performance and high-throughput systems.
4. Explain the hype cycle of new technologies with a neat diagram.
5. Write notes on the Internet of Things and cyber-physical systems.
6. Explain multicore CPUs and the five multithreading designs with a diagram.
7. Explain the virtual machine architectures and the VM primitive operations with neat diagrams.
8. Explain the cluster architecture, single-system image and the critical cluster design issues.
9. Explain P2P systems and overlay networks. What are the challenges of P2P computing?
10. Explain the three cloud service models. Give the reasons for using the cloud.
11. Explain the layered architecture of SOA for web services and grids. Compare web services with REST.
12. State Amdahl's law and Gustafson's law. Solve a problem on speedup and efficiency.
13. Explain fault tolerance and system availability with a formula and an example.
14. Explain the network threats, security responsibilities and defense technologies.
15. Explain the energy efficiency of distributed systems at four layers. What is DVFS?
:::
