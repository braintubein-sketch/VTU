---
code: BCS601
subject: Cloud Computing
scheme: VTU 2022 Scheme
module: 3
title: Cloud Platform Architecture over Virtualized Data Centers
syllabus: Cloud computing and service models, data center design and interconnection networks, architectural design of compute and storage clouds, public cloud platforms: GAE, AWS and Azure, inter-cloud resource management. (Text: Kai Hwang, Geoffrey C. Fox and Jack J. Dongarra, Distributed and Cloud Computing, chapter 4: 4.1 to 4.5) 
---

# 3.1 Cloud Computing and Service Models

Cloud computing gives computing as a service over the Internet. The cloud is built on **virtualized data centers**. This module explains the kinds of clouds, the design of the data centers, the architecture of a cloud platform, the three large public clouds and the way several clouds work together.

## 3.1.1 Public, private and hybrid clouds

The idea of the cloud developed from cluster, grid and utility computing. Cluster and grid computing use many computers in parallel. Utility computing and SaaS give computing resources as a service with **pay per use**. The cloud uses dynamic resources to deliver many services to the end users.

**Centralized versus distributed computing.** Cloud computing is a **high-throughput computing (HTC)** paradigm in which the infrastructure gives the services through a large data center or server farm. The users need not buy servers; they access the shared resources from anywhere at any time through their devices. Each machine in the cloud must be fault tolerant, so the data must be **replicated**.

:::fig Public, private and hybrid clouds (dashed line: one hybrid cloud)
type: draw
size: 460 145
poly 140 91 320 91 320 131 140 131 thin fill=blue
text 230 118.4 "Public clouds on the Internet" center bold size=7.4
text 230 105.4 "GAE, AWS, Azure, Salesforce" center size=7
text 230 94.4 "paid users" center size=7
poly 35 15 185 15 185 59 35 59 thin fill=green
text 110 46.4 "Private cloud" center bold size=7.4
text 110 34.4 "on the intranet of one" center size=7
text 110 24.4 "organization" center size=7
poly 275 15 425 15 425 59 275 59 thin fill=green
text 350 46.4 "Private cloud" center bold size=7.4
text 350 34.4 "of another organization" center size=7
pline 28.0 7 238.0 7 238.0 79 330.0 79 330.0 139 132.0 139 132.0 79 28.0 79 28.0 7 dash
text 28 86.4 "hybrid cloud:" left bold size=7.2
text 28 77.9 "" left size=7.2
arrow 150 60 190 90 red
arrow 200 90 160 60 red
:::

| Kind | Who owns it | Who can use it | Example |
|---|---|---|---|
| **Public cloud** | A service provider. It is built over the Internet | Any user who has **paid** for the service | Google App Engine, Amazon Web Services, Microsoft Azure, IBM Blue Cloud, Salesforce Force.com |
| **Private cloud** | One organization. It is built within the domain of an **intranet** | Only the owning clients and their partners | NASA Nebula, the European CERN cloud, a bank's own cloud |
| **Hybrid cloud** | Both: a private cloud with extra capacity from an external public cloud | The owner; some data and services go outside in a controlled way | Research Compute Cloud (RC2) of IBM |

- A **public cloud** promotes standardization, saves capital cost and gives flexibility. A published price plan and an SLA are offered.
- A **private cloud** gives more control, efficiency, resiliency, security and privacy. It gives the local users a flexible and agile infrastructure.
- A **hybrid cloud** operates in the middle with many compromises. It is useful at the peak time (**cloud bursting**): the normal work is done inside, the extra load goes to the public cloud.

**Data center networking structure.** The core of a cloud is the **server cluster (VM cluster)**. The cluster nodes are used as **compute nodes**. A few **control nodes** manage and monitor the activities. **Gateway nodes** give the access points from outside, and they can also be used for security control of the whole cloud platform.

## 3.1.2 Cloud ecosystem and enabling technologies

**Cost model.** In classic computing the company buys all the hardware and software, pays the experts and keeps the system running; this is a large **capital cost** before the first user comes, and the **operational cost** grows with the users. In cloud computing there is **no up-front cost**: only the variable cost for the use. So a cloud is very good for start-ups and small companies.

**Cloud design objectives:**

1. **Shifting the computing from desktops to data centers.** Processing, storage and software delivery move to the data centers over the Internet.
2. **Service provisioning and cloud economics.** The providers sign SLAs with the consumers; the services must be efficient in computing, storage and power.
3. **Scalability in performance.** The platform, software and infrastructure must scale when the number of users grows.
4. **Data privacy protection.** Can you trust data centers to handle your private data? This must be answered.
5. **High quality of cloud services (QoS).** It must be standardized so that clouds can work together.
6. **New standards and interfaces.** They solve the **data lock-in** problem; universally accepted APIs give high portability.

**The cloud ecosystem.** An ecosystem of providers, users and technologies has grown around the public clouds. Four levels of it are shown for private clouds.

:::fig Four levels of the cloud ecosystem
type: draw
size: 460 119
poly 35 91 245 91 245 113 35 113 thin fill=blue
text 140 99.3 "Cloud users" center bold size=7.4
text 254 96.8 "need a flexible platform" left size=7.4
arrow 140 91 140 85 navy
poly 35 63 245 63 245 85 35 85 thin fill=green
text 140 71.3 "Cloud management" center bold size=7.4
text 254 68.8 "interface like EC2, WSRF, vCloud" left size=7.4
arrow 140 63 140 57 navy
poly 35 35 245 35 245 57 35 57 thin fill=cream
text 140 43.3 "Virtual infrastructure (VI) management" center bold size=7.4
text 254 40.8 "OpenNebula, vSphere, Eucalyptus" left size=7.4
arrow 140 35 140 29 navy
poly 35 7 245 7 245 29 35 29 thin fill=pink
text 140 15.3 "VM management" center bold size=7.4
text 254 12.8 "Xen, KVM, VMware on each host" left size=7.4
:::

- At the **user** end, the consumers demand a flexible platform.
- At the **cloud management** level, the cloud manager gives virtualized resources over an IaaS platform.
- At the **virtual infrastructure (VI) management** level, the manager allocates VMs over many server clusters.
- At the **VM management** level, the VM managers handle the VMs installed on individual host machines.

## 3.1.3 Infrastructure-as-a-service (IaaS)

This model lets the users use **virtualized IT resources for computing, storage and networking**. The user can deploy and run his applications over the chosen OS environment. The user does **not manage or control the cloud infrastructure**, but has control over the **OS, storage, deployed applications** and possibly some networking components. IaaS covers **storage as a service, compute instances as a service and communication as a service**.

A **virtual private cloud (VPC)** gives a private network section inside the public cloud. Example: a company keeps its web server in a public subnet and its database in a private subnet.

| IaaS provider | VM instance | API and access |
|---|---|---|
| **Amazon EC2** | Many types, 1 to 20 EC2 processors, 1.7 to 15 GB memory at the beginning | CLI or web service portal |
| **GoGrid** | 1 to 6 CPUs, 0.5 to 8 GB | REST, Java, PHP, Python, Ruby |
| **Rackspace Cloud** | Four-core CPU, 0.25 to 16 GB | REST, Python, PHP, Java, C#, .NET |
| **FlexiScale (UK)** | 1 to 4 CPUs, 0.5 to 16 GB | Web console |

## 3.1.4 Platform-as-a-service (PaaS) and software-as-a-service (SaaS)

**PaaS.** To develop, deploy and manage applications with the given resources, a **cloud platform with proper software support** is needed. It includes the OS and the **runtime library** support. It is an **integrated computer system with both hardware and software infrastructure**. The user application can be written in the programming languages and tools supported by the provider (Java, Python, .NET). The user does not manage the cloud infrastructure below. The platform lets developers from all parts of the world work together, and third parties can give software management, integration and monitoring.

| PaaS | Languages and tools | Programming model |
|---|---|---|
| **Google App Engine** | Python, Java, Eclipse-based IDE | MapReduce, web programming on demand |
| **Salesforce Force.com** | Apex, Eclipse-based IDE, web-based wizard | Workflow, Excel-like formula, web programming |
| **Microsoft Azure** | .NET, Azure tools for Visual Studio | Unrestricted model |
| **Amazon Elastic MapReduce** | Hive, Pig, Java, Ruby and others | MapReduce |
| **Aneka** | .NET, stand-alone SDK | Threads, task, MapReduce |

**SaaS.** It is a **browser-initiated application software for thousands of paid cloud customers**. On the customer side there is no up-front investment in servers or software licensing. On the provider side the costs are low compared with the usual hosting of user applications. The customer data is stored in the cloud of the vendor. Examples: **Google Docs and Gmail, Microsoft SharePoint, and the CRM software of Salesforce**.

**Mashup of cloud services.** Users often combine services of different clouds. For example, a web site can use GAE for the web front end, and EC2 and S3 of Amazon for a heavy back-end job.

:::note Example 1 (Who does what?)
**Question.** A college wants (a) e-mail for all students, (b) to run its own Python web application without managing servers, (c) five Linux machines for a laboratory. Which service model is right for each one, and what will the college manage?

**Solution.**

| Need | Model | The college manages |
|---|---|---|
| (a) E-mail | SaaS | Only the accounts and settings |
| (b) Python application | PaaS | The application code and its data |
| (c) Linux machines | IaaS | The OS updates, software, users and firewall rules inside the VMs |
:::

# 3.2 Data-Center Design and Interconnection Networks

A data center is built with a large number of servers through a huge interconnection network. It can be a large warehouse or a small container.

## 3.2.1 Warehouse-scale data-center design

Large data centers are like a shopping mall under one roof (11 times the area of a football field) with **400,000 to 1 million servers**. A small one may have 1,000 servers. The larger the data center, the lower the unit cost. For a data center of 400 times the size, the network cost per unit is about 7 times less, the storage cost about 5.7 times less, and one administrator can manage about 1,000 servers in place of 140.

**Data center construction requirements.** Most data centers use commercially available parts. An off-the-shelf server has several processor sockets, each with a multicore CPU and its internal caches, shared DRAM and attached disks. The servers sit in racks: about **40 servers in a rack** are joined by a rack switch, and the racks are joined by cluster-level switches. The disks can be attached to each server, or there can be a NAS.

**Cooling system.** The room has a **raised floor** for hiding cables, power lines and cold air. The **CRAC** units (computer room air conditioning) blow the cold air under the floor. It comes up through perforated tiles in front of the racks (**cold aisle**), passes through the servers and leaves at the back (**hot aisle**). The hot air goes back to the CRAC units at the top. The cold air is about 12 to 14 °C.

**Interconnection network.** Five special requirements must be met: **low latency, high bandwidth, low cost, network expandability with support for the message-passing interface (MPI), and fault tolerance**. In detail:

- **Application traffic support:** point-to-point and collective MPI communication, and the traffic of distributed file systems and MapReduce.
- **Network expandability:** with thousands of servers, the network must allow more servers to be added. It must support load balancing and the movement of data.
- **Fault tolerance and graceful degradation:** redundant servers and links give many paths between two nodes. Software must handle failures without stopping the service.
- **Switch-centric design:** the switches connect the server nodes, as in the **fat tree**. No change is needed in the servers. **Server-centric design** changes the OS of the servers; special drivers relay the traffic.

**Fat-tree interconnection network.** The topology has two layers: server nodes at the bottom, and the **edge switches** and **aggregation switches** above them, grouped in **pods**. The **core switches** connect the pods. There are many paths between any two servers, so the traffic can be balanced and a link failure can be tolerated. All the switches can be cheap and identical.

:::fig A fat tree of 4-port switches: 4 pods and 16 servers (green)
type: draw
size: 460 135.6
poly 68 113.6 112 113.6 112 129.6 68 129.6 thin fill=pink
text 90 119.2 "core" center size=6.8
poly 158 113.6 202 113.6 202 129.6 158 129.6 thin fill=pink
text 180 119.2 "core" center size=6.8
poly 258 113.6 302 113.6 302 129.6 258 129.6 thin fill=pink
text 280 119.2 "core" center size=6.8
poly 348 113.6 392 113.6 392 129.6 348 129.6 thin fill=pink
text 370 119.2 "core" center size=6.8
pline 16.0 101.6 116.0 101.6 116.0 21.6 16.0 21.6 16.0 101.6 dash
line 44 97.6 90 113.6 thin
line 44 97.6 180 113.6 thin
line 44 81.6 44 67.6 navy
line 44 81.6 88 67.6 navy
poly 26 82.1 62 82.1 62 97.1 26 97.1 thin fill=cream
text 44 87.4 "aggr." center size=6.2
poly 26 52.1 62 52.1 62 67.1 26 67.1 thin fill=blue
text 44 57.3 "edge" center size=6.4
line 44 52.1 35 38.6 thin
poly 27.5 26.6 42.5 26.6 42.5 38.6 27.5 38.6 thin fill=green
line 44 52.1 53 38.6 thin
poly 45.5 26.6 60.5 26.6 60.5 38.6 45.5 38.6 thin fill=green
line 88 97.6 280 113.6 thin
line 88 97.6 370 113.6 thin
line 88 81.6 44 67.6 navy
line 88 81.6 88 67.6 navy
poly 70 82.1 106 82.1 106 97.1 70 97.1 thin fill=cream
text 88 87.4 "aggr." center size=6.2
poly 70 52.1 106 52.1 106 67.1 70 67.1 thin fill=blue
text 88 57.3 "edge" center size=6.4
line 88 52.1 79 38.6 thin
poly 71.5 26.6 86.5 26.6 86.5 38.6 71.5 38.6 thin fill=green
line 88 52.1 97 38.6 thin
poly 89.5 26.6 104.5 26.6 104.5 38.6 89.5 38.6 thin fill=green
text 66 7 "pod 1" center size=7
pline 126.0 101.6 226.0 101.6 226.0 21.6 126.0 21.6 126.0 101.6 dash
line 154 97.6 90 113.6 thin
line 154 97.6 180 113.6 thin
line 154 81.6 154 67.6 navy
line 154 81.6 198 67.6 navy
poly 136 82.1 172 82.1 172 97.1 136 97.1 thin fill=cream
text 154 87.4 "aggr." center size=6.2
poly 136 52.1 172 52.1 172 67.1 136 67.1 thin fill=blue
text 154 57.3 "edge" center size=6.4
line 154 52.1 145 38.6 thin
poly 137.5 26.6 152.5 26.6 152.5 38.6 137.5 38.6 thin fill=green
line 154 52.1 163 38.6 thin
poly 155.5 26.6 170.5 26.6 170.5 38.6 155.5 38.6 thin fill=green
line 198 97.6 280 113.6 thin
line 198 97.6 370 113.6 thin
line 198 81.6 154 67.6 navy
line 198 81.6 198 67.6 navy
poly 180 82.1 216 82.1 216 97.1 180 97.1 thin fill=cream
text 198 87.4 "aggr." center size=6.2
poly 180 52.1 216 52.1 216 67.1 180 67.1 thin fill=blue
text 198 57.3 "edge" center size=6.4
line 198 52.1 189 38.6 thin
poly 181.5 26.6 196.5 26.6 196.5 38.6 181.5 38.6 thin fill=green
line 198 52.1 207 38.6 thin
poly 199.5 26.6 214.5 26.6 214.5 38.6 199.5 38.6 thin fill=green
text 176 7 "pod 2" center size=7
pline 236.0 101.6 336.0 101.6 336.0 21.6 236.0 21.6 236.0 101.6 dash
line 264 97.6 90 113.6 thin
line 264 97.6 180 113.6 thin
line 264 81.6 264 67.6 navy
line 264 81.6 308 67.6 navy
poly 246 82.1 282 82.1 282 97.1 246 97.1 thin fill=cream
text 264 87.4 "aggr." center size=6.2
poly 246 52.1 282 52.1 282 67.1 246 67.1 thin fill=blue
text 264 57.3 "edge" center size=6.4
line 264 52.1 255 38.6 thin
poly 247.5 26.6 262.5 26.6 262.5 38.6 247.5 38.6 thin fill=green
line 264 52.1 273 38.6 thin
poly 265.5 26.6 280.5 26.6 280.5 38.6 265.5 38.6 thin fill=green
line 308 97.6 280 113.6 thin
line 308 97.6 370 113.6 thin
line 308 81.6 264 67.6 navy
line 308 81.6 308 67.6 navy
poly 290 82.1 326 82.1 326 97.1 290 97.1 thin fill=cream
text 308 87.4 "aggr." center size=6.2
poly 290 52.1 326 52.1 326 67.1 290 67.1 thin fill=blue
text 308 57.3 "edge" center size=6.4
line 308 52.1 299 38.6 thin
poly 291.5 26.6 306.5 26.6 306.5 38.6 291.5 38.6 thin fill=green
line 308 52.1 317 38.6 thin
poly 309.5 26.6 324.5 26.6 324.5 38.6 309.5 38.6 thin fill=green
text 286 7 "pod 3" center size=7
pline 346.0 101.6 446.0 101.6 446.0 21.6 346.0 21.6 346.0 101.6 dash
line 374 97.6 90 113.6 thin
line 374 97.6 180 113.6 thin
line 374 81.6 374 67.6 navy
line 374 81.6 418 67.6 navy
poly 356 82.1 392 82.1 392 97.1 356 97.1 thin fill=cream
text 374 87.4 "aggr." center size=6.2
poly 356 52.1 392 52.1 392 67.1 356 67.1 thin fill=blue
text 374 57.3 "edge" center size=6.4
line 374 52.1 365 38.6 thin
poly 357.5 26.6 372.5 26.6 372.5 38.6 357.5 38.6 thin fill=green
line 374 52.1 383 38.6 thin
poly 375.5 26.6 390.5 26.6 390.5 38.6 375.5 38.6 thin fill=green
line 418 97.6 280 113.6 thin
line 418 97.6 370 113.6 thin
line 418 81.6 374 67.6 navy
line 418 81.6 418 67.6 navy
poly 400 82.1 436 82.1 436 97.1 400 97.1 thin fill=cream
text 418 87.4 "aggr." center size=6.2
poly 400 52.1 436 52.1 436 67.1 400 67.1 thin fill=blue
text 418 57.3 "edge" center size=6.4
line 418 52.1 409 38.6 thin
poly 401.5 26.6 416.5 26.6 416.5 38.6 401.5 38.6 thin fill=green
line 418 52.1 427 38.6 thin
poly 419.5 26.6 434.5 26.6 434.5 38.6 419.5 38.6 thin fill=green
text 396 7 "pod 4" center size=7
:::

For switches with k ports: there are **k pods**; each pod has k/2 edge and k/2 aggregation switches; there are **(k/2)^{2} core switches**; and the network can join **k^{3}/4 servers**.

:::note Example 2 (Size of a fat tree)
**Question.** A data center uses a fat tree of 48-port switches. Find the number of pods, core switches, all switches and servers.

**Solution.** k = 48.

Pods = **48**. Core switches = 24^{2} = **576**. Switches in the pods = 48 × (24 + 24) = 2,304. All switches = 2,304 + 576 = **2,880**. Servers = 48^{3}/4 = 110,592/4 = **27,648**.
:::

## 3.2.2 Modular data center in shipping containers

A modern data center can be built as a **set of containers** brought by truck. Inside the container, rows of server racks with a network and a cooling system are ready. It is a "data center in a box".

- **Advantages:** lower cost of cooling, fast deployment, easy moving to a place with cheap power, and a high density. One 40-foot container can house hundreds to thousands of servers, for example the **ICE Cube** of SGI.
- **Construction:** it starts with one system (server), then moves to a rack system, and finally to a container. The container must be weatherproof and easy to transport.

**Interconnection of modular data centers.** Inside a container, a **server-centric** network such as **BCube** is used. Every server has several ports and is connected to switches at several levels (BCube_{0}, BCube_{1} and so on). There are many parallel paths between any two nodes, and the OS of the server does the routing. **MDCube** joins many BCube containers with high-speed links into a very large data center.

## 3.2.3 Data-center management issues

- **Making common users happy:** the data center must give a quality service to most users for at least 30 years.
- **Controlled information flow:** it should be made simple. Sustained services and high availability are the main goals.
- **Multiuser manageability:** the system must support all the functions, including traffic flow, database updating and server maintenance.
- **Scalability for database growth:** the storage, processing, I/O, power and cooling must grow as the workload increases.
- **Reliability in virtualized infrastructure:** failover, fault tolerance and VM live migration protect the applications from failures.
- **Low cost for both users and providers.**
- **Security enforcement and data protection:** privacy and defense mechanisms against network attacks.
- **Green information technology:** saving power and upgrading the energy efficiency.

# 3.3 Architectural Design of Compute and Storage Clouds

## 3.3.1 A generic cloud architecture design

An Internet cloud is a **public cluster of servers provisioned on demand** to do web services or distributed applications with the resources of a data center.

**Four design goals of a cloud platform:** **scalability, virtualization, efficiency and reliability**. Clouds support **Web 2.0** applications. The cloud management receives the user request, finds the right resources, and calls the **provisioning services**, which invoke the resources.

**Enabling technologies for clouds:**

| Technology | Benefit |
|---|---|
| **Fast platform deployment** | Fast, efficient and flexible deployment of resources for a dynamic computing environment |
| **Virtual clusters on demand** | A virtualized cluster of VMs is provisioned to satisfy the demand, and reconfigured as the workload changes |
| **Multitenant techniques** | SaaS distributes software to a large number of users at the same time, with resource sharing |
| **Massive data processing** | Internet search and web services need it, often for personalized services |
| **Web-scale communication** | E-commerce, distance education, telemedicine, social networking, digital government |
| **Distributed storage** | Large-scale storage of personal records and public archives needs distributed storage over the clouds |
| **Licensing and billing services** | License management and billing services help all types of cloud services in utility computing |

:::fig A generic cloud architecture
type: draw
size: 460 121
poly 11 63 69 63 69 87 11 87 thin fill=blue
text 40 72.3 "User" center bold size=7.4
poly 92 88 188 88 188 110 92 110 thin fill=lav
text 140 96.4 "User interface" center size=7.2
poly 92 48 188 48 188 70 92 70 thin fill=lav
text 140 56.4 "Service catalog" center size=7.2
poly 202 88 302 88 302 110 202 110 thin fill=cream
text 252 96.5 "System management" center size=7
poly 202 48 302 48 302 70 202 70 thin fill=cream
text 252 56.5 "Provisioning tool" center size=7
poly 202 8 302 8 302 30 202 30 thin fill=cream
text 252 16.5 "Monitoring, metering" center size=7
arrow 69 81 92 95 navy
arrow 69 69 92 61 navy
arrow 188 99 202 99 navy
arrow 188 59 202 59 navy
arrow 252 88 252 70 navy
arrow 252 48 252 30 navy
poly 456.0 61 455.6 66.6 454.6 72.2 452.8 77.7 450.3 83 447.2 88 443.4 92.7 439.0 97.1 434.2 101.1 428.8 104.7 423.0 107.8 416.8 110.3 410.4 112.4 403.7 113.8 396.9 114.7 390.0 115 383.1 114.7 376.3 113.8 369.6 112.4 363.2 110.3 357.0 107.8 351.2 104.7 345.8 101.1 341.0 97.1 336.6 92.7 332.8 88 329.7 83 327.2 77.7 325.4 72.2 324.4 66.6 324.0 61 324.4 55.4 325.4 49.8 327.2 44.3 329.7 39 332.8 34 336.6 29.3 341.0 24.9 345.8 20.9 351.2 17.3 357.0 14.2 363.2 11.7 369.6 9.6 376.3 8.2 383.1 7.3 390.0 7 396.9 7.3 403.7 8.2 410.4 9.6 416.8 11.7 423.0 14.2 428.8 17.3 434.2 20.9 439.0 24.9 443.4 29.3 447.2 34 450.3 39 452.8 44.3 454.6 49.8 455.6 55.4 thin fill=blue
text 390 98.4 "the cloud" center bold size=7.2
poly 345 76 371 76 371 90 345 90 thin fill=green
text 358 80.8 "VM" center size=6
poly 345 56 371 56 371 70 345 70 thin fill=green
text 358 60.8 "VM" center size=6
poly 345 36 371 36 371 50 345 50 thin fill=cream
text 358 40.8 "disk" center size=6
poly 377 76 403 76 403 90 377 90 thin fill=green
text 390 80.8 "VM" center size=6
poly 377 56 403 56 403 70 377 70 thin fill=green
text 390 60.8 "VM" center size=6
poly 377 36 403 36 403 50 377 50 thin fill=cream
text 390 40.8 "disk" center size=6
poly 409 76 435 76 435 90 409 90 thin fill=green
text 422 80.8 "VM" center size=6
poly 409 56 435 56 435 70 409 70 thin fill=green
text 422 60.8 "VM" center size=6
poly 409 36 435 36 435 50 409 50 thin fill=cream
text 422 40.8 "disk" center size=6
text 390 19.4 "physical servers" center size=6.6
arrow 302 59 325 59 navy
poly 92 8 188 8 188 30 92 30 thin fill=pink
text 140 16.5 "Security and trust" center size=7
:::

**The architecture.** The cloud is seen as a massive cluster of servers. The servers can be physical or VMs. The **user interface** takes the request and the **service catalog** shows the services. The **system management** tool allocates the resources, and the **provisioning tool** carves out the machines from the cloud. The cloud platform has also distributed storage and the services on top of it. Software infrastructure watches the **status of each node**. The whole is protected by security and trust functions.

## 3.3.2 Layered cloud architectural development

The architecture of a cloud is developed at **three layers: infrastructure, platform and application**.

:::fig The three layers of cloud development
type: draw
size: 460 133
poly 80 105 380 105 380 127 80 127 thin fill=blue
text 230 113.4 "Application layer: SaaS (CRM, e-commerce, office)" center size=7.2
poly 80 71 380 71 380 93 80 93 thin fill=green
text 230 79.4 "Platform layer: PaaS (develop, test, monitor)" center size=7.2
poly 80 37 380 37 380 59 80 59 thin fill=cream
text 230 45.4 "Infrastructure layer: IaaS" center size=7.2
poly 98 7 182 7 182 25 98 25 thin fill=grey
text 140 13.5 "virtual compute" center size=7
arrow 140 25 140 36 navy
poly 188 7 272 7 272 25 188 25 thin fill=grey
text 230 13.5 "virtual storage" center size=7
arrow 230 25 230 36 navy
poly 278 7 362 7 362 25 278 25 thin fill=grey
text 320 13.5 "virtual network" center size=7
arrow 320 25 320 36 navy
arrow 230 59 230 70 navy
arrow 230 93 230 104 navy
:::

- The **infrastructure layer** is deployed first. It is built with virtualized compute, storage and network resources. Virtualization gives automated provisioning and a better use of the hardware. It supports IaaS.
- The **platform layer** is for general-purpose and repeated use of a collection of software resources. It gives an environment to develop applications, to test the operation flows and to monitor the results. It should assure **scalability, dependability and security**. It is a **system middleware** between the other two layers.
- The **application layer** is a collection of all the software modules for SaaS applications: office management, e-commerce, CRM, financial transactions, supply chain.

Not all clouds have to use all the layers. Different services take the resources at different layers in their own way.

**Market-oriented cloud architecture.** The consumers depend on the cloud for more and more of their computing needs, so they ask for a **specific level of QoS**, which the provider must maintain in the negotiated SLA. A market-oriented resource management balances the **supply and demand**.

:::fig Market-oriented cloud architecture
type: draw
size: 460 168
poly 160 144 300 144 300 162 160 162 thin fill=blue
text 230 150.4 "Users or brokers" center bold size=7.2
arrow 230 144 230 133 navy
poly 60 58 400 58 400 132 60 132 thin fill=white
text 230 118.4 "SLA resource allocator" center bold size=7.4
poly 80 97 380 97 380 113 80 113 thin fill=cream
text 230 102.5 "service request examiner and admission control" center size=7
poly 69.5 66 130.5 66 130.5 84 69.5 84 thin fill=green
text 100 72.6 "VM monitor" center size=6.6
poly 134.5 66 195.5 66 195.5 84 134.5 84 thin fill=green
text 165 72.6 "dispatcher" center size=6.6
poly 199.5 66 260.5 66 260.5 84 199.5 84 thin fill=green
text 230 72.6 "pricing" center size=6.6
poly 264.5 66 325.5 66 325.5 84 264.5 84 thin fill=green
text 295 72.6 "accounting" center size=6.6
poly 329.5 66 390.5 66 390.5 84 329.5 84 thin fill=green
text 360 72.6 "req. monitor" center size=6.6
arrow 230 97 230 85 navy
arrow 165 57 165 45 navy
arrow 100 45 100 57 navy
poly 73 27 117 27 117 43 73 43 thin fill=pink
text 95 32.6 "VM" center size=6.8
poly 127 27 171 27 171 43 127 43 thin fill=pink
text 149 32.6 "VM" center size=6.8
poly 181 27 225 27 225 43 181 43 thin fill=pink
text 203 32.6 "VM" center size=6.8
poly 235 27 279 27 279 43 235 43 thin fill=pink
text 257 32.6 "VM" center size=6.8
poly 289 27 333 27 333 43 289 43 thin fill=pink
text 311 32.6 "VM" center size=6.8
poly 343 27 387 27 387 43 343 43 thin fill=pink
text 365 32.6 "VM" center size=6.8
poly 65 7 395 7 395 23 65 23 thin fill=grey
text 230 12.5 "Physical machines" center size=7
:::

| Part | Work |
|---|---|
| **Users or brokers** | Submit service requests from anywhere in the world |
| **SLA resource allocator** | The interface between the data center and the users. It has the parts below |
| **Service request examiner and admission control** | Examines the request for its QoS needs and decides to accept or reject it, so that no resource is overloaded |
| **Pricing mechanism** | Decides how the service is charged (by time, by fixed rate or by supply and demand) |
| **Accounting mechanism** | Keeps the actual usage, from which the final cost is calculated |
| **VM monitor** | Keeps track of the availability of the VMs and their resources |
| **Dispatcher** | Starts the execution of the accepted requests on the allocated VMs |
| **Service request monitor** | Keeps track of the execution progress |

**QoS factors.** The most important QoS parameters are **time, cost, reliability, and trust/security**. They can change with time, because the business also changes.

## 3.3.3 Virtualization support and disaster recovery

One very distinguishing feature of a cloud is the use of **system virtualization**. The VMs are containers of cloud services. The provisioning tools find the physical machines and deploy the VMs before scheduling the service. The users do not care about the physical hardware.

| Public cloud | How virtualization is used |
|---|---|
| **AWS** | Extreme flexibility: the user runs any application in own VMs |
| **GAE** | Limited application-level virtualization: the user builds only on services made by Google |
| **Microsoft Azure** | Programming-level virtualization (.NET virtualization) |

**Advantages of VMs in the cloud:** system administrators give a correctly configured VM and so users have full privileges in them; the applications can be moved without problem; developers can test in any OS without extra machines.

**VM cloning for disaster recovery.** In the traditional way, one physical machine is recovered on another physical machine: hardware configuration, OS installation, backup agents and a long restart are needed. This is slow and costly (perhaps 40 hours). With virtualization the **OS and the applications are encapsulated in a VM**, so these steps are not needed. A **clone of the running VM** is kept ready on a remote server; only one of them is active. When the local VM fails, the remote clone is activated from the last **snapshot**. The **recovery time** becomes very short.

## 3.3.4 Architectural design challenges

Six challenges of cloud architecture are listed here with a possible solution.

| Challenge | Problem | Solution |
|---|---|---|
| **1. Service availability and data lock-in** | A single company's service can be a single point of failure. The APIs are proprietary, so customers cannot easily move their data and programs | Use **several cloud providers**; **standardize the APIs** so that SaaS can run on many clouds |
| **2. Data privacy and security concerns** | The public network brings more attacks: DoS, hijacking, rootkits, man-in-the-middle during VM migration | Encrypted storage, virtual LANs, firewalls and packet filters; some laws need the data inside the country |
| **3. Unpredictable performance and bottlenecks** | VMs share the CPU and the memory well, but the **I/O sharing** is a problem; the transfer of large data is costly | Better I/O architectures and OSs; remove weak servers; wide links |
| **4. Distributed storage and software bugs** | The storage must grow and shrink with the use. Errors in very large systems cannot be reproduced in small ones | Efficient distributed SAN; debugging with VMs; well-designed simulators |
| **5. Cloud scalability, interoperability and standardization** | Pay as you go needs quick scaling. Different clouds use different VM formats | **OVF** (Open Virtualization Format), an open and portable packaging format for VMs; live migration between different hosts |
| **6. Software licensing and reputation sharing** | Commercial licenses do not fit utility computing. One customer's bad behaviour can hurt the reputation of the whole cloud | Pay-for-use and bulk-use licenses; reputation-guarding services; legal responsibility fixed in the SLA |

# 3.4 Public Cloud Platforms: GAE, AWS and Azure

## 3.4.1 Public clouds and service offerings

Cloud services are asked by computing and IT administrators, software vendors and end users. At the **top level**, individual users and organizations use SaaS. At the **middle level**, the developers use PaaS. At the **bottom level**, IaaS gives compute, storage and communication.

| Feature | Google cloud | Amazon EC2 | Microsoft Azure | Salesforce |
|---|---|---|---|---|
| **Service** | PaaS, SaaS | IaaS, PaaS | PaaS, SaaS | PaaS, SaaS |
| **Virtualization** | Application container | OS level on a Xen hypervisor | OS level on Hyper-V | Not clear |
| **Dynamic provisioning** | Not clear | EC2, auto scaling | Fabric controller | Not clear |
| **Storage** | GFS, BigTable | EBS, S3, SimpleDB | SQL Azure, blob | Force.com database |
| **Languages** | Python, Java | Customized with the VM | .NET, Java, PHP | Apex |

## 3.4.2 Google App Engine (GAE)

Google has the largest search engine facilities. It has hundreds of data centers and hundreds of thousands of servers over the world. It has made its key technologies for its own use: **Google File System (GFS), MapReduce, BigTable and Chubby**. In 2008 Google announced **GAE**, a web application platform that became common for many small cloud providers.

| Building block | Use |
|---|---|
| **GFS** | Stores large amounts of data |
| **MapReduce** | Application program development and parallel processing |
| **Chubby** | Distributed application lock service |
| **BigTable** | Storage service for accessing structured data |

:::fig Google cloud platform and GAE
type: draw
size: 460 146
poly 65 122 395 122 395 140 65 140 thin fill=blue
text 230 128.5 "Users: Google Docs, Gmail, Earth, applications of other companies" center size=7
poly 65 94 395 94 395 112 65 112 thin fill=lav
text 230 100.5 "GAE front end: runtime (Python, Java), datastore, admin console" center size=7
arrow 230 122 230 113 navy
arrow 230 94 230 85 navy
poly 65 66.5 155 66.5 155 83.5 65 83.5 thin fill=pink
text 110 72.5 "scheduler" center size=7
poly 185 66.5 275 66.5 275 83.5 185 83.5 thin fill=pink
text 230 72.5 "Chubby lock" center size=7
poly 305 66.5 395 66.5 395 83.5 305 83.5 thin fill=pink
text 350 72.5 "GFS master" center size=7
poly 41 7 159 7 159 59 41 59 thin fill=white
poly 45 40.5 99 40.5 99 53.5 45 53.5 thin fill=blue
text 72 44.8 "user app" center size=6.2
poly 101 40.5 155 40.5 155 53.5 101 53.5 thin fill=green
text 128 44.8 "BigTable" center size=6.2
poly 45 25.5 99 25.5 99 38.5 45 38.5 thin fill=cream
text 72 29.8 "scheduler" center size=6.2
poly 101 25.5 155 25.5 155 38.5 101 38.5 thin fill=cream
text 128 29.8 "GFS chunk" center size=6.2
poly 45 11 155 11 155 23 45 23 thin fill=grey
text 100 14.8 "Linux" center size=6.2
poly 171 7 289 7 289 59 171 59 thin fill=white
poly 175 40.5 229 40.5 229 53.5 175 53.5 thin fill=blue
text 202 44.8 "user app" center size=6.2
poly 231 40.5 285 40.5 285 53.5 231 53.5 thin fill=green
text 258 44.8 "BigTable" center size=6.2
poly 175 25.5 229 25.5 229 38.5 175 38.5 thin fill=cream
text 202 29.8 "scheduler" center size=6.2
poly 231 25.5 285 25.5 285 38.5 231 38.5 thin fill=cream
text 258 29.8 "GFS chunk" center size=6.2
poly 175 11 285 11 285 23 175 23 thin fill=grey
text 230 14.8 "Linux" center size=6.2
poly 301 7 419 7 419 59 301 59 thin fill=white
poly 305 40.5 359 40.5 359 53.5 305 53.5 thin fill=blue
text 332 44.8 "user app" center size=6.2
poly 361 40.5 415 40.5 415 53.5 361 53.5 thin fill=green
text 388 44.8 "BigTable" center size=6.2
poly 305 25.5 359 25.5 359 38.5 305 38.5 thin fill=cream
text 332 29.8 "scheduler" center size=6.2
poly 361 25.5 415 25.5 415 38.5 361 38.5 thin fill=cream
text 388 29.8 "GFS chunk" center size=6.2
poly 305 11 415 11 415 23 305 23 thin fill=grey
text 360 14.8 "Linux" center size=6.2
:::

The user applications run on **web applications under GAE**. All the Google applications run on the same building blocks. In a typical cluster, a **GFS master**, a **scheduler** and a **Chubby lock service** manage the nodes; each node runs a **scheduler slave, a GFS chunk server and a BigTable server**, with user applications.

**Five functional modules of the GAE platform:**

1. **The datastore:** object-oriented, distributed, structured data storage based on BigTable. It secures the data management.
2. **The application runtime environment:** a platform for scalable web programming and execution. It supports Python and Java (and more languages now).
3. **The software development kit (SDK):** for local application development. The users can do test runs and upload the code.
4. **The administration console:** for easy management of the user application development cycle, not of the physical resources.
5. **The GAE web service infrastructure:** special interfaces to guarantee a flexible use and management of storage and network resources.

**GAE applications.** Best-known are the Google Search Engine, **Google Docs, Google Earth and Gmail**. They can support a large number of users at the same time. Third-party providers can use GAE to build their cloud applications. GAE gives free services within a quota to all Gmail owners.

## 3.4.3 Amazon Web Services (AWS)

Amazon is a leader in public cloud services. It uses the **IaaS model**. **VMs are used to share the computing resources both flexibly and reliably**, and the user can install any software in them.

:::fig The AWS architecture
type: draw
size: 460 131
poly 20 99 100 99 100 121 20 121 thin fill=blue
text 60 107.3 "User" center bold size=7.4
poly 20 7 100 7 100 29 20 29 thin fill=blue
text 60 15.3 "Developer" center bold size=7.4
poly 140 99 228 99 228 121 140 121 thin fill=lav
text 184 111.9 "Elastic Load" center size=6.6
text 184 103.3 "Balancing" center size=6.6
arrow 100 110 139 110 navy
poly 248 55 332 55 332 121 248 121 thin fill=white
text 290 108.4 "EC2 instances" center bold size=7
poly 253 87.5 287 87.5 287 102.5 253 102.5 thin fill=green
text 270 92.6 "VM" center size=6.6
poly 293 87.5 327 87.5 327 102.5 293 102.5 thin fill=green
text 310 92.6 "VM" center size=6.6
poly 253 67.5 287 67.5 287 82.5 253 82.5 thin fill=green
text 270 72.6 "VM" center size=6.6
poly 293 67.5 327 67.5 327 82.5 293 82.5 thin fill=green
text 310 72.6 "VM" center size=6.6
arrow 228 108 247 102 navy
poly 140 54 228 54 228 74 140 74 thin fill=cream
text 184 61.6 "Auto Scaling" center size=6.8
arrow 228 66 247 76 navy
poly 140 7 228 7 228 29 140 29 thin fill=cream
text 184 15.6 "CloudWatch" center size=6.8
arrow 184 29 184 53 navy
arrow 100 18 139 18 navy
arrow 290 54 200 29.5 thin
poly 363 107 453 107 453 125 363 125 thin fill=pink
text 408 113.6 "S3: objects" center size=6.8
arrow 333 98 362 116 navy
poly 363 83 453 83 453 101 363 101 thin fill=pink
text 408 89.6 "EBS: blocks" center size=6.8
arrow 333 88 362 92 navy
poly 363 59 453 59 453 77 363 77 thin fill=pink
text 408 65.6 "SimpleDB, RDS" center size=6.8
arrow 333 88 362 68 navy
poly 363 35 453 35 453 53 363 53 thin fill=lav
text 408 41.6 "SQS: queues" center size=6.8
arrow 333 72 362 44 navy
text 330 9.4 "the management services watch and scale the VMs" center size=6.8
:::

| Service area | Service name and use |
|---|---|
| **Compute** | **EC2** (Elastic Compute Cloud), **Elastic MapReduce**, **Auto Scaling** |
| **Messaging** | **SQS** (Simple Queue Service), **SNS** (Simple Notification Service) |
| **Storage** | **S3** (Simple Storage Service), **EBS** (Elastic Block Store), import/export |
| **Content delivery** | **CloudFront** |
| **Monitoring** | **CloudWatch** |
| **Support, workforce** | AWS Premium Support, **Mechanical Turk** |
| **Database** | **SimpleDB, RDS** (Relational Database Service) |
| **Networking** | **VPC**, **Elastic Load Balancing**, Route 53 |
| **Payments** | Flexible Payments Service (FPS), DevPay |
| **E-commerce** | Fulfillment Web Service (FWS) |

- **EC2** gives the virtualized platform to the host VMs where the cloud application runs.
- **S3** gives an object-oriented storage service for users. **EBS** gives a block storage interface that can support traditional applications.
- **SQS** ensures a reliable message service between two processes. A message is kept even when the receiver is not running.
- **CloudWatch** watches EC2: CPU use, disk reads and writes and network traffic. **Auto Scaling** increases or decreases the number of instances with the demand, and **Elastic Load Balancing** distributes the traffic over them.

## 3.4.4 Microsoft Windows Azure

Microsoft launched the Windows Azure platform in 2008 to meet the challenges in cloud computing. It is built over Microsoft data centers. The platform is divided into **three major component platforms** and is managed by the **fabric controller**.

:::fig The Windows Azure platform
type: draw
size: 460 140.4
poly 65 7 395 7 395 27 65 27 thin fill=grey
text 230 14.4 "Microsoft data center: servers and network" center size=7.2
poly 65 34 395 34 395 56 65 56 thin fill=pink
text 230 42.4 "Fabric controller: manages all the nodes" center bold size=7.2
poly 66 63 226 63 226 87 66 87 thin fill=cream
text 146 76.9 "Compute:" center size=6.8
text 146 68.3 "web and worker roles" center size=6.8
poly 234 63 394 63 394 87 234 87 thin fill=cream
text 314 76.9 "Storage:" center size=6.8
text 314 68.3 "blobs, tables, queues" center size=6.8
arrow 146 56 146 63 navy
arrow 314 56 314 63 navy
poly 67 99 129 99 129 123 67 123 thin fill=blue
text 98 112.9 "Live" center size=6.6
text 98 104.3 "service" center size=6.6
poly 133 99 195 99 195 123 133 123 thin fill=green
text 164 112.9 ".NET" center size=6.6
text 164 104.3 "service" center size=6.6
poly 199 99 261 99 261 123 199 123 thin fill=blue
text 230 112.9 "SQL" center size=6.6
text 230 104.3 "Azure" center size=6.6
poly 265 99 327 99 327 123 265 123 thin fill=green
text 296 112.9 "SharePoint" center size=6.6
text 296 104.3 "service" center size=6.6
poly 331 99 393 99 393 123 331 123 thin fill=blue
text 362 112.9 "Dynamic CRM" center size=6.6
text 362 104.3 "service" center size=6.6
arrow 146 87 146 98 navy
arrow 314 87 314 98 navy
text 230 128.4 "developers and users: SOAP and REST" center size=7.2
:::

Azure manages all the servers, storage and network resources of the data center. On top of the infrastructure are the building blocks for different cloud services:

- **Live service:** users can visit Microsoft Live applications and work on data across many machines at the same time.
- **.NET service:** supports application development on local hosts and execution on cloud machines.
- **SQL Azure:** makes it easier to use the relational database of the SQL server in the cloud.
- **SharePoint service:** a scalable and manageable platform to develop special business applications in upgraded web services.
- **Dynamic CRM service:** a business platform for managing customer relationship applications in financing, marketing, sales and promotions.

All these services can be used with the traditional Microsoft software: Windows Live, Office Live, Exchange Online, SharePoint Online and Dynamics CRM Online. Azure applies the standard web protocols **SOAP and REST**, and lets the developers combine it with third-party languages and platforms.

# 3.5 Inter-Cloud Resource Management

## 3.5.1 Extended cloud computing services

Six layers of cloud services can be seen. The lower three are related to the hardware and the network; the upper three are IaaS, PaaS and SaaS.

:::fig Six layers of cloud services with example companies
type: draw
size: 460 142
poly 45 117 235 117 235 136 45 136 thin fill=blue
text 140 123.9 "SaaS: applications" center bold size=7.2
text 246 121.3 "Salesforce, Gmail" left size=7.2
poly 45 95 235 95 235 114 45 114 thin fill=green
text 140 101.9 "PaaS: platform" center bold size=7.2
text 246 99.3 "Force.com, GAE, Azure" left size=7.2
poly 45 73 235 73 235 92 45 92 thin fill=cream
text 140 79.9 "IaaS: infrastructure" center bold size=7.2
text 246 77.3 "Amazon AWS, Rackspace" left size=7.2
poly 45 51 235 51 235 70 45 70 thin fill=lav
text 140 57.9 "LaaS: collocation (location)" center bold size=7.2
text 246 55.3 "Savvis, Internap, Digital Realty" left size=7.2
poly 45 29 235 29 235 48 45 48 thin fill=pink
text 140 35.9 "NaaS: network" center bold size=7.2
text 246 33.3 "AT&T, Qwest" left size=7.2
poly 45 7 235 7 235 26 45 26 thin fill=grey
text 140 13.9 "HaaS: hardware, virtualization" center bold size=7.2
text 246 11.3 "VMware, Intel, IBM, Xen" left size=7.2
:::

The **bottom layer** gives **Hardware as a Service (HaaS)**. The next layer interconnects all the hardware: **Network as a Service (NaaS)**; virtual LANs also belong to it. The next is **Location as a Service (LaaS)**: collocation to house, power and secure the physical hardware and the network. It is also called **Security as a Service (SaaS)**. These three together support IaaS, over which PaaS and SaaS are built.

| | Cloud players: vendors or providers | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| **IT administrators / cloud providers** | Publish SLAs | Monitor SLAs | Enable the service platforms | Monitor SLAs and deploy software |
| **Software developers (vendors)** | Deploy and store data | Use as a platform | Enable the platforms through configurators and APIs | Develop and deploy software |
| **End users or business users** | Use | To deploy and store data | To develop and test web software | Use the business software |

**Cloud service tasks and trends.** SaaS is the most used today in business: **CRM** (Salesforce), collaboration, marketing. PaaS is used by Google, Salesforce and Facebook. IaaS is used by Amazon, Windows Azure and RackSpace. Collocation services support many data centers.

**Software stack for cloud computing.** The platform must have high throughput, high availability and fault tolerance, and no central point of failure. From the bottom: hardware, OS, VMs or containers, **distributed storage** (GFS, HDFS), **cluster management, data management, programming environment** and applications.

**Runtime support services.** A cluster monitors the running status of the entire cluster; a **scheduler** queues the tasks and assigns them to the nodes. In SaaS, the software runs over the cluster, and the user reaches it in the browser.

## 3.5.2 Resource provisioning and platform deployment

**Provisioning of compute resources (VMs).** The providers sign SLAs with the users. The SLAs must commit sufficient resources (CPU, memory, bandwidth) for a preset period. If too little is given (**underprovisioning**), the SLA is broken and the provider pays a penalty. If too much is given (**overprovisioning**), the resources are wasted and the income falls. Deploying an autonomous system for efficient provisioning is difficult because of: the unpredictable user demand, software and hardware failures, different services, power management, and conflicts in the SLAs.

:::fig Capacity and demand
type: draw
size: 460 127
poly 20 33.6 136 33.6 136 95.6 20 95.6 thin fill=grey
poly 20 33.6 20 48.3 21.9 50.1 23.9 52.2 25.8 54.7 27.7 57.4 29.7 60.2 31.6 63.1 33.5 66 35.5 68.7 37.4 71.2 39.3 73.4 41.3 75.2 43.2 76.7 45.1 77.7 47.1 78.2 49 78.2 50.9 77.9 52.9 77.1 54.8 76 56.7 74.6 58.7 73 60.6 71.3 62.5 69.6 64.5 68 66.4 66.5 68.3 65.3 70.3 64.3 72.2 63.7 74.1 63.5 76.1 63.7 78 64.3 79.9 65.2 81.9 66.4 83.8 68 85.7 69.7 87.7 71.5 89.6 73.3 91.5 75.1 93.5 76.8 95.4 78.2 97.3 79.2 99.3 79.9 101.2 80.2 103.1 80 105.1 79.4 107 78.3 108.9 76.7 110.9 74.8 112.8 72.5 114.7 69.9 116.7 67.2 118.6 64.4 120.5 61.6 122.5 58.8 124.4 56.3 126.3 54 128.3 52 130.2 50.5 132.1 49.3 134.1 48.6 136 48.3 136 33.6 fill=green
pline 20.0 48.3 21.9 50.1 23.9 52.2 25.8 54.7 27.7 57.4 29.7 60.2 31.6 63.1 33.5 66 35.5 68.7 37.4 71.2 39.3 73.4 41.3 75.2 43.2 76.7 45.1 77.7 47.1 78.2 49.0 78.2 50.9 77.9 52.9 77.1 54.8 76 56.7 74.6 58.7 73 60.6 71.3 62.5 69.6 64.5 68 66.4 66.5 68.3 65.3 70.3 64.3 72.2 63.7 74.1 63.5 76.1 63.7 78.0 64.3 79.9 65.2 81.9 66.4 83.8 68 85.7 69.7 87.7 71.5 89.6 73.3 91.5 75.1 93.5 76.8 95.4 78.2 97.3 79.2 99.3 79.9 101.2 80.2 103.1 80 105.1 79.4 107.0 78.3 108.9 76.7 110.9 74.8 112.8 72.5 114.7 69.9 116.7 67.2 118.6 64.4 120.5 61.6 122.5 58.8 124.4 56.3 126.3 54 128.3 52 130.2 50.5 132.1 49.3 134.1 48.6 136.0 48.3 navy
line 20 95.6 136 95.6 red
arrow 20 33.6 144 33.6 thin
arrow 20 33.6 20 111.6 thin
text 78 115 "(a) overprovisioning" center bold size=7
text 136 21 "time" right size=6.6
poly 172 33.6 288 33.6 288 61.6 172 61.6 thin fill=grey
poly 172 33.6 172 48.3 173.9 50.1 175.9 52.2 177.8 54.7 179.7 57.4 181.7 60.2 183.6 61.6 185.5 61.6 187.5 61.6 189.4 61.6 191.3 61.6 193.3 61.6 195.2 61.6 197.1 61.6 199.1 61.6 201 61.6 202.9 61.6 204.9 61.6 206.8 61.6 208.7 61.6 210.7 61.6 212.6 61.6 214.5 61.6 216.5 61.6 218.4 61.6 220.3 61.6 222.3 61.6 224.2 61.6 226.1 61.6 228.1 61.6 230 61.6 231.9 61.6 233.9 61.6 235.8 61.6 237.7 61.6 239.7 61.6 241.6 61.6 243.5 61.6 245.5 61.6 247.4 61.6 249.3 61.6 251.3 61.6 253.2 61.6 255.1 61.6 257.1 61.6 259 61.6 260.9 61.6 262.9 61.6 264.8 61.6 266.7 61.6 268.7 61.6 270.6 61.6 272.5 61.6 274.5 58.8 276.4 56.3 278.3 54 280.3 52 282.2 50.5 284.1 49.3 286.1 48.6 288 48.3 288 33.6 fill=green
poly 182.6 61.6 183.6 63.1 185.5 66 187.5 68.7 189.4 71.2 191.3 73.4 193.3 75.2 195.2 76.7 197.1 77.7 199.1 78.2 201 78.2 202.9 77.9 204.9 77.1 206.8 76 208.7 74.6 210.7 73 212.6 71.3 214.5 69.6 216.5 68 218.4 66.5 220.3 65.3 222.3 64.3 224.2 63.7 226.1 63.5 228.1 63.7 230 64.3 231.9 65.2 233.9 66.4 235.8 68 237.7 69.7 239.7 71.5 241.6 73.3 243.5 75.1 245.5 76.8 247.4 78.2 249.3 79.2 251.3 79.9 253.2 80.2 255.1 80 257.1 79.4 259 78.3 260.9 76.7 262.9 74.8 264.8 72.5 266.7 69.9 268.7 67.2 270.6 64.4 271.6 61.6 fill=pink
pline 172.0 48.3 173.9 50.1 175.9 52.2 177.8 54.7 179.7 57.4 181.7 60.2 183.6 63.1 185.5 66 187.5 68.7 189.4 71.2 191.3 73.4 193.3 75.2 195.2 76.7 197.1 77.7 199.1 78.2 201.0 78.2 202.9 77.9 204.9 77.1 206.8 76 208.7 74.6 210.7 73 212.6 71.3 214.5 69.6 216.5 68 218.4 66.5 220.3 65.3 222.3 64.3 224.2 63.7 226.1 63.5 228.1 63.7 230.0 64.3 231.9 65.2 233.9 66.4 235.8 68 237.7 69.7 239.7 71.5 241.6 73.3 243.5 75.1 245.5 76.8 247.4 78.2 249.3 79.2 251.3 79.9 253.2 80.2 255.1 80 257.1 79.4 259.0 78.3 260.9 76.7 262.9 74.8 264.8 72.5 266.7 69.9 268.7 67.2 270.6 64.4 272.5 61.6 274.5 58.8 276.4 56.3 278.3 54 280.3 52 282.2 50.5 284.1 49.3 286.1 48.6 288.0 48.3 navy
line 172 61.6 288 61.6 red
arrow 172 33.6 296 33.6 thin
arrow 172 33.6 172 111.6 thin
text 230 115 "(b) underprovisioning" center bold size=7
text 288 21 "time" right size=6.6
poly 324 33.6 324 72.3 338.5 72.3 338.5 83.2 353 83.2 353 83.2 367.5 83.2 367.5 73.8 382 73.8 382 81 396.5 81 396.5 85.2 411 85.2 411 83.3 425.5 83.3 425.5 65.2 440 65.2 440 33.6 thin fill=grey
poly 324 33.6 324 48.3 325.9 50.1 327.9 52.2 329.8 54.7 331.7 57.4 333.7 60.2 335.6 63.1 337.5 66 339.5 68.7 341.4 71.2 343.3 73.4 345.3 75.2 347.2 76.7 349.1 77.7 351.1 78.2 353 78.2 354.9 77.9 356.9 77.1 358.8 76 360.7 74.6 362.7 73 364.6 71.3 366.5 69.6 368.5 68 370.4 66.5 372.3 65.3 374.3 64.3 376.2 63.7 378.1 63.5 380.1 63.7 382 64.3 383.9 65.2 385.9 66.4 387.8 68 389.7 69.7 391.7 71.5 393.6 73.3 395.5 75.1 397.5 76.8 399.4 78.2 401.3 79.2 403.3 79.9 405.2 80.2 407.1 80 409.1 79.4 411 78.3 412.9 76.7 414.9 74.8 416.8 72.5 418.7 69.9 420.7 67.2 422.6 64.4 424.5 61.6 426.5 58.8 428.4 56.3 430.3 54 432.3 52 434.2 50.5 436.1 49.3 438.1 48.6 440 48.3 440 33.6 fill=green
pline 324.0 48.3 325.9 50.1 327.9 52.2 329.8 54.7 331.7 57.4 333.7 60.2 335.6 63.1 337.5 66 339.5 68.7 341.4 71.2 343.3 73.4 345.3 75.2 347.2 76.7 349.1 77.7 351.1 78.2 353.0 78.2 354.9 77.9 356.9 77.1 358.8 76 360.7 74.6 362.7 73 364.6 71.3 366.5 69.6 368.5 68 370.4 66.5 372.3 65.3 374.3 64.3 376.2 63.7 378.1 63.5 380.1 63.7 382.0 64.3 383.9 65.2 385.9 66.4 387.8 68 389.7 69.7 391.7 71.5 393.6 73.3 395.5 75.1 397.5 76.8 399.4 78.2 401.3 79.2 403.3 79.9 405.2 80.2 407.1 80 409.1 79.4 411.0 78.3 412.9 76.7 414.9 74.8 416.8 72.5 418.7 69.9 420.7 67.2 422.6 64.4 424.5 61.6 426.5 58.8 428.4 56.3 430.3 54 432.3 52 434.2 50.5 436.1 49.3 438.1 48.6 440.0 48.3 navy
pline 324.0 72.3 338.5 72.3 338.5 83.2 353.0 83.2 353.0 83.2 367.5 83.2 367.5 73.8 382.0 73.8 382.0 81 396.5 81 396.5 85.2 411.0 85.2 411.0 83.3 425.5 83.3 425.5 65.2 440.0 65.2 red
arrow 324 33.6 448 33.6 thin
arrow 324 33.6 324 111.6 thin
text 382 115 "(c) elastic provisioning" center bold size=7
text 440 21 "time" right size=6.6
text 230 7 "red line: capacity, blue line: demand, grey: waste, pink: demand that is not served" center size=6.8
:::

(a) **Overprovisioning** for the peak wastes much (the grey area). (b) **Underprovisioning** loses users and revenue when the demand is above the capacity. (c) With **elastic provisioning** the capacity follows the demand, so both the waste and the loss are small. This is the aim of the methods below.

**Three methods of resource provisioning:**

| Method | Idea | Good and weak points |
|---|---|---|
| **Demand-driven** | It adds or removes VM instances based on the **current utilization**. If the use of a resource has been above a threshold for some time, the scheme **increases** it; below another threshold, it decreases it | Easy to implement (Amazon's auto scaling). It does not work well if the workload changes suddenly |
| **Event-driven** | Instances are added or removed based on a **specific time event**, such as a festival sale or an exam-result day. The demand before the event is predicted | Small loss of QoS if the event is predicted correctly. Otherwise the waste is large |
| **Popularity-driven** | The Internet searches for the **popularity of certain applications**, and instances are created by the popularity demand | Minimal loss of QoS if the popularity is predicted correctly. Waste if the traffic does not come |

:::note Example 3 (Demand-driven provisioning)
**Question.** One VM serves 50 requests per second. The rule is: add one VM when the average use is above 80 percent, and remove one when it is below 40 percent. At present there are 4 VMs and 180 requests per second. What will happen? After an hour the load is 70 requests per second.

**Solution.** Capacity = 4 × 50 = 200. Use = 180/200 = **90 percent**, above 80, so one VM is added: 180/250 = **72 percent**. This is inside the limits, so it stops at **5 VMs**.

Later: use = 70/250 = 28 percent, below 40, so one VM is removed: 70/200 = 35 percent; one more: 70/150 = **47 percent**. It stops at **3 VMs**.
:::

**Dynamic resource deployment.** The **InterGrid** is a Java-implemented software system that lets users create cloud execution environments on top of all the participating grid resources. **InterGrid gateways (IGG)** have **peering arrangements**. Under a peak demand, an IGG (1) asks for VMs from another gateway, (2) a request is granted and the VMs are enacted, and (3) a **DVE (distributed virtual environment) manager** deploys them as a virtual cluster, where the user's job runs.

**Provisioning of storage resources.** The data storage layer is built on top of the physical or virtual servers. The data is stored in the clusters of the provider and can be reached from anywhere.

| System | Features |
|---|---|
| **GFS** (Google File System) | Very large sustainable reading and writing bandwidth, mostly **continuous accessing and not random** |
| **HDFS** (Hadoop Distributed File System) | The open-source clone of GFS, written in Java. Similar to POSIX but not fully compatible |
| **Amazon S3 and EBS** | S3 stores and retrieves data from remote servers; EBS is built on S3 for virtual disks of the instances |

## 3.5.3 Virtual machine creation and management

- **Independent service management.** Independent services ask for facilities to run unrelated tasks. The developer uses APIs; in Amazon EC2 the developer can manage instances for different providers.
- **Running third-party applications.** Cloud platforms have to support applications made by third-party providers. The APIs are often in the form of services; the web application engines hide the complex parts.
- **Virtual machine manager.** The VM manager is the link between the gateway and the resources. The gateway does not share the physical resources directly; it depends on virtualization technology. It uses **OpenNebula** as the VI engine, and it can deploy on Amazon EC2 too. The manager gives a public API for submitting and controlling the VMs.
- **Virtual machine templates.** A VM template is like a computer's configuration. It has: the number of **cores**, the amount of **memory**, the **kernel** used to boot the VM's OS, the **disk image** with the VM's file system, and the **price per hour** of using a VM.
- **Distributed VM management.** A distributed VM manager makes requests for VMs and queries their status. It asks for VMs from the gateway on behalf of the user application. It obtains the list of requested VMs, with their public and private IP addresses and a **Secure Shell (SSH)** access.

## 3.5.4 Global exchange of cloud resources

To support a large number of users in all parts of the world, a provider has data centers at many places. Even then no single provider can have data centers everywhere. So a **global cloud exchange** brings together the service providers and the consumers. The **Cloudbus** project (University of Melbourne) proposed **InterCloud**.

:::fig InterCloud: exchange of cloud resources through brokers and coordinators
type: draw
size: 460 142.4
poly 175 61 285 61 285 89 175 89 thin fill=pink
text 230 76.7 "Cloud Exchange" center bold size=7.2
text 230 68.1 "(market maker)" center bold size=7.2
poly 25 103 95 103 95 123 25 123 thin fill=blue
text 60 110.4 "Broker 1" center size=7.2
arrow 96 113 173 85.6 navy
poly 25 65 95 65 95 85 25 85 thin fill=blue
text 60 72.4 "Broker 2" center size=7.2
arrow 96 75 173 75 navy
poly 25 27 95 27 95 47 25 47 thin fill=blue
text 60 34.4 "Broker n" center size=7.2
arrow 96 37 173 64.4 navy
poly 335 101 445 101 445 125 335 125 thin fill=green
text 390 114.8 "Cloud A" center size=7
text 390 106.2 "coordinator" center size=7
arrow 334 113 287 85.6 navy
poly 335 63 445 63 445 87 335 87 thin fill=green
text 390 76.8 "Cloud B" center size=7
text 390 68.2 "coordinator" center size=7
arrow 334 75 287 75 navy
poly 335 25 445 25 445 49 335 49 thin fill=green
text 390 38.8 "Cloud C" center size=7
text 390 30.2 "coordinator" center size=7
arrow 334 37 287 64.4 navy
text 60 128.4 "for the consumers" center size=7
text 390 130.4 "data centers that sell" center size=7
text 230 96.4 "directory, auctions, bank" center size=7
text 134 38.4 "request" center size=6.8
text 312 38.4 "offer" center size=6.8
pline 60.0 27 60.0 7 390.0 7 red
arrow 390 7 390 24 red
text 230 9.4 "after the match: SLA and use of the VMs" center size=7
:::

| Component | Work |
|---|---|
| **Cloud Exchange (CEx)** | The **market maker**. It brings producers and consumers together, collects the demand of the brokers and compares it with the supply published by the coordinators. Trading is based on models such as commodity markets and auctions |
| **Cloud coordinator** | Every cloud data center has one. It evaluates the resource demand, allocates resources and publishes the offers |
| **Broker** | Acts for the consumers. It negotiates with the coordinators for the resources that meet the QoS needs of the user |
| **SLA** | It gives the details of the service and the agreed metrics, with incentives and penalties |
| **Bank** | The financial transactions of the SLA between the participants are done in a secure way by an independent financial institution |

:::note Common mistakes in this module
- Mixing up NaaS, LaaS and HaaS with the three main models. The main service models are IaaS, PaaS and SaaS.
- Saying that a hybrid cloud is a shared public cloud. It is a private cloud with added capacity from a public cloud.
- Calling Google App Engine an IaaS. It is a PaaS; Amazon EC2 is the IaaS.
- Giving BigTable as a file system. GFS is the file system; BigTable stores structured data.
- Exchanging overprovisioning and underprovisioning. Overprovisioning wastes resources; underprovisioning breaks the SLA.
- Using k^{3}/2 for the servers in a fat tree. The correct value is k^{3}/4.
- Writing only the names of the six design challenges. Give the problem and the solution of each.
- Leaving the fabric controller out of the Azure diagram.
:::

# 3.6 Practice (with answers)

:::panel
1. Which cloud is built within the intranet of an organization? **Answer:** Private cloud
2. In which model does the user control the OS? **Answer:** IaaS
3. How many servers can a fat tree of 8-port switches join? **Answer:** 8^{3}/4 = 128
4. Which service of AWS gives a reliable queue between two processes? **Answer:** SQS
5. Which method adds VMs just before a festival sale? **Answer:** Event-driven provisioning
6. Which Google building block is a lock service? **Answer:** Chubby
7. Name the open format for packaging VMs. **Answer:** OVF
8. Who acts for the consumer in the InterCloud? **Answer:** The broker
9. One VM serves 100 requests/s. How many VMs are needed for 420 requests/s with at most 70 percent use? **Answer:** 420/70 = 6
10. Which part of the SLA allocator decides to accept a request? **Answer:** The service request examiner and admission control
:::

# Quick Revision

:::panel
- Public: pay and use. Private: intranet of one owner. Hybrid: private with extra public capacity.
- IaaS: virtual machines, storage, network. PaaS: platform with runtime and tools. SaaS: software in the browser.
- Ecosystem levels: users, cloud management, VI management, VM management.
- Data center: warehouse scale or container; about 40 servers in a rack; cold and hot aisles.
- Network needs: low latency, high bandwidth, low cost, MPI support, fault tolerance.
- Fat tree: k pods, (k/2)^{2} core switches, k^{3}/4 servers. BCube is server-centric.
- Platform goals: scalability, virtualization, efficiency, reliability.
- Layers: infrastructure, platform, application.
- Market-oriented cloud: admission control, pricing, accounting, VM monitor, dispatcher, request monitor.
- Six challenges: availability and lock-in, privacy, performance, storage and bugs, scalability, licensing.
- GAE: GFS, MapReduce, BigTable, Chubby. AWS: EC2, S3, EBS, SQS, SimpleDB. Azure: fabric controller, SQL Azure, .NET, Live.
- Provisioning: demand-driven, event-driven, popularity-driven.
- InterCloud: exchange, coordinators, brokers.
:::

# 3.7 Important Exam Questions

:::panel
1. Explain public, private and hybrid clouds with a neat diagram.
2. Explain the cloud design objectives and the cloud ecosystem.
3. Explain IaaS, PaaS and SaaS with examples.
4. Explain warehouse-scale data center design and its cooling system.
5. Explain the requirements of data center interconnection networks and the fat-tree topology.
6. Explain modular data centers and the data center management issues.
7. Explain the generic cloud architecture and the enabling technologies.
8. Explain the layered cloud architectural development.
9. Explain the market-oriented cloud architecture with a neat diagram.
10. Explain the six architectural design challenges of a cloud with their solutions.
11. Explain the architecture and the functional modules of Google App Engine.
12. Explain the Amazon Web Services architecture and its services.
13. Explain the Microsoft Windows Azure platform with a neat diagram.
14. Explain the three methods of resource provisioning with the demand and capacity curves.
15. Explain the global exchange of cloud resources (InterCloud).
:::
