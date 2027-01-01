---
code: BCS601
subject: Cloud Computing
scheme: VTU 2022 Scheme
module: 5
title: Cloud Programming and Software Environments
syllabus: Features of cloud and grid platforms, parallel and distributed computing paradigms, programming support for Google App Engine, programming on Amazon AWS and Microsoft Azure, emerging cloud software environments. (Text: Kai Hwang, Geoffrey C. Fox and Jack J. Dongarra, Distributed and Cloud Computing, chapter 6: 6.1 to 6.5) 
---

# 5.1 Features of Cloud and Grid Platforms

A programmer does not need to know how the hardware of a cloud works. He needs to know **which features the platform offers** and **which programming model** fits his problem. This module explains both, and then shows how programs are written for Google App Engine, Amazon AWS and Microsoft Azure.

## 5.1.1 Cloud capabilities and platform features

Commercial clouds need broad capabilities. They offer cost-effective utility computing with the elasticity to scale up and down in power. Beyond this they offer many added features, commonly called **Platform as a Service (PaaS)**.

| Capability | Description |
|---|---|
| **Physical or virtual computing platform** | The cloud environment has some physical and some virtual platforms. Virtual platforms give isolated environments for different applications and users |
| **Massive data storage service, distributed file system** | With large data sets, the cloud gives large disk capacity and an interface to put and get data. The distributed file system has an interface like a local file system |
| **Massive database storage service** | Some distributed file systems are enough for storage; some applications need to save structured or semistructured data, as in a DBMS |
| **Massive data processing method and programming model** | The platform gives a programming model that hides the thousands of nodes, failures and scaling |
| **Workflow and data query language support** | An abstraction over the infrastructure, like SQL for a database |
| **Programming interface and service deployment** | Web interfaces or special APIs: J2EE, PHP, ASP, Rails; Ajax for a better user experience |
| **Runtime support** | It is transparent to the user: distributed monitoring, distributed task scheduler, distributed locking |
| **Support services** | Data and computing services: data parallel execution and so on |

**Infrastructure cloud features:** accounting, **appliances** (preconfigured VM images), authentication and authorization (single sign-on), data transport, operating systems (Apple, Android, Linux, Windows), a program library, registry, security, scheduling, software as a service, virtualization.

**Traditional features in cluster, grid and parallel computing:** cluster management (ROCKS, xCAT), data management, grid programming environment, OpenMP and threading, portals, scalable parallel environments (MPI), virtual organizations and workflow.

**Platform features of clouds:**

| Feature | Meaning |
|---|---|
| **Blob** | Basic storage of large objects: Azure Blob, Amazon S3 |
| **DPFS** | Support of file systems for data-parallel computing: GFS (MapReduce), HDFS (Hadoop), Cosmos (Dryad) |
| **Fault tolerance** | Built into MapReduce; largely ignored in grids |
| **MapReduce** | Hadoop on Linux, Dryad on Windows HPCS, Twister on Windows and Linux |
| **Monitoring, notification, queues** | Inca, pub-sub; Azure Queue, Amazon SQS |
| **Scalable synchronization** | Google Chubby, Apache ZooKeeper |
| **SQL, table** | Relational databases; tables like BigTable and HBase without SQL |
| **Web role and worker role** | The web front end and the background work, as in Azure and GAE |

## 5.1.2 Traditional features common to grids and clouds

- **Workflow.** A workflow links many cloud and noncloud services in real applications. Examples: Pegasus, Taverna, Kepler, Swift; the commercial Pipeline Pilot; **Trident** of Microsoft, which runs on Azure or any Windows system. A workflow is like a graph of steps in which the output of one goes to the next.
- **Data transport.** The cost (in time and money) of moving data into and out of a commercial cloud is often a serious difficulty. If commercial clouds become an important part of a national infrastructure, high-bandwidth links will be made. Special structures like cloud blobs and tables allow **parallel data transfer**.
- **Security, privacy and availability.** Techniques: use **virtual clustering** to achieve dynamic resource provisioning with a minimum overhead; use **stable and persistent data storage** with fast queries; use special APIs for authenticating users and sending e-mail; access the cloud resources with the security protocols **HTTPS and SSL**; use fine-grained access control to protect the data integrity and deter hackers; protect shared data sets from malicious change, deletion or copyright violation; include features for **higher availability with VM life migration**; use a **reputation system** to protect the data centers.

## 5.1.3 Data features and databases

| Feature | Description |
|---|---|
| **Program library** | A VM image library to manage the images used in clouds |
| **Blobs and drives** | The basic storage concept: **blobs** in Azure and **S3** in Amazon. They are organized in **containers** (Azure) or **buckets** (Amazon). A disk can be attached to compute instances: **Azure drives** and **Elastic Block Store** |
| **DPFS** | Google File System, HDFS and Cosmos. They are made for **compute-data affinity**: the program runs where the data is |
| **SQL and relational databases** | Both Amazon and Azure offer relational databases, for the data that needs SQL |
| **Table and NOSQL databases** | Simplified structures without a schema: **BigTable** (Google), **SimpleDB** (Amazon), **Azure Table**, HBase, CouchDB. They are triple stores or document stores |
| **Queuing services** | Both Amazon and Azure have robust and scalable queues. They let the components of an application talk to each other. The messages are short (less than 8 KB) and have a REST interface with **at-least-once delivery** |

## 5.1.4 Programming and runtime support

- **Worker and web roles.** The **roles** of Azure give special support for cloud scheduling. A **web role** gives an interesting approach to portals; GAE is mainly aimed at web applications. A **worker role** is a schedulable process, started automatically. The task queues between them are an important idea for building fault-tolerant programs.
- **MapReduce.** There is a large interest in **data-parallel languages** that execute loosely coupled computations over different data samples. Hadoop, Dryad and CGL-MapReduce are the best known.
- **Cloud programming models.** GAE and Aneka are also programming models for the cloud. Iterative MapReduce gives portability between cloud, HPC and cluster environments.
- **SaaS.** Services are used in the same way in commercial clouds and in modern distributed systems. No special support is necessary beyond the general tools.

# 5.2 Parallel and Distributed Programming Paradigms

## 5.2.1 Parallel computing and programming paradigms

Consider a distributed computing system of networked nodes that runs a parallel or a distributed program. The following issues must be solved:

| Issue | Meaning |
|---|---|
| **Partitioning** | **Computation partitioning** splits a job into smaller tasks that can run at the same time. **Data partitioning** splits the input or intermediate data into smaller pieces |
| **Mapping** | It assigns the smaller tasks or data pieces to the underlying resources. It is normally done by the resource allocators of the system |
| **Synchronization** | Workers must be coordinated, for example to prevent a race condition. A task may depend on the data of another task |
| **Communication** | It is needed when the intermediate data must be sent to other workers |
| **Scheduling** | When the number of tasks is larger than the number of workers, a scheduler picks the sequence of tasks by the scheduling policy |

**Motivation for programming paradigms.** Handling the whole data flow of parallel programming by hand is very time-consuming and needs special knowledge. Paradigms and models **hide** these details. They (1) improve the **productivity** of the programmers, (2) decrease the **time to market**, (3) use the resources more efficiently, (4) increase the system **throughput** and (5) support **higher levels of abstraction**. MapReduce, Hadoop and Dryad are the most used.

## 5.2.2 MapReduce

**MapReduce** is a software framework that supports parallel and distributed computing on **large data sets**. It abstracts the data flow and gives two interfaces in the form of two functions: **Map** and **Reduce**. The user overrides these two functions; the framework does the partitioning, mapping, synchronization, communication and scheduling.

:::fig The MapReduce framework: the user writes only Map and Reduce
type: draw
size: 460 141
poly 11 41.6 81 41.6 81 101.6 11 101.6 thin fill=grey
text 46 73.4 "input file" center size=7
text 46 64.8 "(key1, val1)" center size=7
poly 112 100.6 176 100.6 176 122.6 112 122.6 thin fill=blue
text 144 108.9 "Map" center bold size=7.4
arrow 82 91.6 110 111.6 navy
poly 112 60.6 176 60.6 176 82.6 112 82.6 thin fill=blue
text 144 68.9 "Map" center bold size=7.4
arrow 82 71.6 110 71.6 navy
poly 112 20.6 176 20.6 176 42.6 112 42.6 thin fill=blue
text 144 28.9 "Map" center bold size=7.4
arrow 82 51.6 110 31.6 navy
poly 209 36.6 283 36.6 283 106.6 209 106.6 thin fill=cream
text 246 77.7 "sort and" center size=7
text 246 69.1 "group by" center size=7
text 246 60.5 "key2" center size=7
arrow 177 111.6 207 91.6 navy
arrow 177 71.6 207 71.6 navy
arrow 177 31.6 207 51.6 navy
poly 314 82.6 378 82.6 378 104.6 314 104.6 thin fill=green
text 346 90.9 "Reduce" center bold size=7.4
arrow 284 84.8 312 93.6 navy
arrow 379 93.6 402 80.4 navy
poly 314 38.6 378 38.6 378 60.6 314 60.6 thin fill=green
text 346 46.9 "Reduce" center bold size=7.4
arrow 284 58.4 312 49.6 navy
arrow 379 49.6 402 62.8 navy
poly 403 49.6 453 49.6 453 93.6 403 93.6 thin fill=grey
text 428 73.4 "output" center size=7
text 428 64.8 "file" center size=7
text 144 129 "list (key2, val2)" center size=6.8
text 346 111 "(key2, list of val2)" center size=6.8
text 246 7 "done by the library" center size=6.8
text 144 7 "written by the user" center size=6.8
text 346 7 "written by the user" center size=6.8
:::

**Formal definition.**

```
Map    (key1, val1)          ->  list (key2, val2)
Reduce (key2, list of val2)  ->  list (val2)
```

**Logical data flow.** The input data to the Map function is a (key, value) pair; for example the key is the line offset in the file and the value is the line. The output of Map is an intermediate set of (key, value) pairs. The library **sorts and groups** all the intermediate values by the key. The Reduce function receives each key with the group of its values and gives the result.

:::note Example 1 (Word count)
**Question.** Show the MapReduce data flow for the two lines "most people ignore most poetry" and "most poetry ignores most people".

**Solution.**

| Stage | Data |
|---|---|
| **Map, line 1** | (most, 1) (people, 1) (ignore, 1) (most, 1) (poetry, 1) |
| **Map, line 2** | (most, 1) (poetry, 1) (ignores, 1) (most, 1) (people, 1) |
| **Sort and group** | (ignore, [1]) (ignores, [1]) (most, [1, 1, 1, 1]) (people, [1, 1]) (poetry, [1, 1]) |
| **Reduce** | (ignore, 1) (ignores, 1) (most, 4) (people, 2) (poetry, 2) |

The Map tasks of the two lines can run on two machines, and every key can be reduced on a different machine.
:::

The same idea in a small Python program (one machine, so that the logic is clear):

```
from collections import defaultdict

def map_fn(line):                      # one pair for every word
    return [(w, 1) for w in line.split()]

def reduce_fn(word, ones):             # add the values of one key
    return word, sum(ones)

lines = ["most people ignore most poetry",
         "most poetry ignores most people"]

pairs = [p for line in lines for p in map_fn(line)]
groups = defaultdict(list)             # shuffle: bring equal keys together
for word, one in pairs:
    groups[word].append(one)

print(pairs[:5])
for word in sorted(groups):
    print(*reduce_fn(word, groups[word]))
```

Output:

```
[('most', 1), ('people', 1), ('ignore', 1), ('most', 1), ('poetry', 1)]
ignore 1
ignores 1
most 4
people 2
poetry 2
```

**Strategy to solve a MapReduce problem: find the unique keys.** All the data that must be combined should get the same key.

| Problem | Key | Value |
|---|---|---|
| Count the occurrence of each word | each word | 1 |
| Count the words of the same length | the length of the word | 1 |
| Count the anagrams (words with the same letters) | the letters of the word in alphabetical order | the word or 1 |

**MapReduce actual data and control flow.** The main responsibility of the framework is to run a user's program on a distributed system.

:::fig Data and control flow of MapReduce (numbers: the steps in the table)
type: draw
size: 460 162.6
poly 180 138.6 280 138.6 280 156.6 180 156.6 thin fill=lav
text 230 145 "User program" center bold size=7.2
poly 195 108.6 265 108.6 265 126.6 195 126.6 thin fill=pink
text 230 115 "Master" center bold size=7.2
arrow 230 138.6 230 127.6 navy
text 236 128 "3" left bold size=6.8
poly 6 81.6 50 81.6 50 97.6 6 97.6 thin fill=grey
text 28 87.2 "split 1" center size=6.6
arrow 50 89.6 72 89.6 navy
poly 74 80.6 130 80.6 130 98.6 74 98.6 thin fill=blue
text 102 87.1 "map" center size=7
arrow 130 89.6 148 89.6 navy
poly 150 80.6 206 80.6 206 98.6 150 98.6 thin fill=blue
text 178 87.2 "combine" center size=6.6
poly 209 80.6 243 80.6 243 98.6 209 98.6 thin fill=cream
line 226 98.6 226 80.6 thin
text 217 84.6 "R1" center size=5.8
text 234.5 84.6 "R2" center size=5.8
arrow 206 89.6 208 89.6 navy
poly 6 51.6 50 51.6 50 67.6 6 67.6 thin fill=grey
text 28 57.2 "split 2" center size=6.6
arrow 50 59.6 72 59.6 navy
poly 74 50.6 130 50.6 130 68.6 74 68.6 thin fill=blue
text 102 57.1 "map" center size=7
arrow 130 59.6 148 59.6 navy
poly 150 50.6 206 50.6 206 68.6 150 68.6 thin fill=blue
text 178 57.2 "combine" center size=6.6
poly 209 50.6 243 50.6 243 68.6 209 68.6 thin fill=cream
line 226 68.6 226 50.6 thin
text 217 54.6 "R1" center size=5.8
text 234.5 54.6 "R2" center size=5.8
arrow 206 59.6 208 59.6 navy
poly 6 21.6 50 21.6 50 37.6 6 37.6 thin fill=grey
text 28 27.2 "split 3" center size=6.6
arrow 50 29.6 72 29.6 navy
poly 74 20.6 130 20.6 130 38.6 74 38.6 thin fill=blue
text 102 27.1 "map" center size=7
arrow 130 29.6 148 29.6 navy
poly 150 20.6 206 20.6 206 38.6 150 38.6 thin fill=blue
text 178 27.2 "combine" center size=6.6
poly 209 20.6 243 20.6 243 38.6 209 38.6 thin fill=cream
line 226 38.6 226 20.6 thin
text 217 24.6 "R1" center size=5.8
text 234.5 24.6 "R2" center size=5.8
arrow 206 29.6 208 29.6 navy
poly 287 70.6 345 70.6 345 88.6 287 88.6 thin fill=cream
text 316 77.3 "sort, group" center size=6.4
arrow 345 79.6 358 79.6 navy
poly 360 70.6 412 70.6 412 88.6 360 88.6 thin fill=green
text 386 77.1 "reduce" center size=7
arrow 412 79.6 422 79.6 navy
poly 423 71.6 457 71.6 457 87.6 423 87.6 thin fill=grey
text 440 77.3 "out 1" center size=6.4
arrow 243 89.6 286 83.2 red
arrow 243 59.6 286 79.6 red
arrow 243 29.6 286 76 red
poly 287 30.6 345 30.6 345 48.6 287 48.6 thin fill=cream
text 316 37.3 "sort, group" center size=6.4
arrow 345 39.6 358 39.6 navy
poly 360 30.6 412 30.6 412 48.6 360 48.6 thin fill=green
text 386 37.1 "reduce" center size=7
arrow 412 39.6 422 39.6 navy
poly 423 31.6 457 31.6 457 47.6 423 47.6 thin fill=grey
text 440 37.3 "out 2" center size=6.4
arrow 243 89.6 286 43.2 navy
arrow 243 59.6 286 39.6 navy
arrow 243 29.6 286 36 navy
arrow 200 111.6 112 99.6 thin
arrow 262 111.6 378 89.6 thin
text 140 109 "map tasks" center size=6.4
text 332 105 "reduce tasks" center size=6.4
text 28 7 "1" center bold size=7
text 61 7 "4" center bold size=7
text 102 7 "5" center bold size=7
text 178 7 "6" center bold size=7
text 226 7 "7" center bold size=7
text 264 7 "8, 9" center bold size=7
text 316 7 "10" center bold size=7
text 386 7 "11" center bold size=7
:::

| Step | What happens |
|---|---|
| **1. Data partitioning** | The library splits the input files in the GFS into M pieces; M is the number of Map tasks |
| **2. Computation partitioning** | The user writes the program as Map and Reduce functions. The library makes copies of the program and starts them on the available computation engines |
| **3. Master and workers** | One copy is the **master**, the others are **workers**. The master picks idle workers and assigns them Map or Reduce tasks |
| **4. Reading the input data (data distribution)** | Each map worker reads its own part of the input split and sends it to its Map function |
| **5. Map function** | It receives the input split as a set of (key, value) pairs and produces intermediate pairs |
| **6. Combiner function** | An **optional local function** in the map worker. It merges the local data of each map worker before sending it over the network, so the communication cost falls |
| **7. Partitioning function** | The pairs with the same key must go to the same Reduce task. A hash gives the region: **Hash(key) mod R**, where R is the number of reduce tasks |
| **8. Synchronization** | The map and reduce workers are coordinated: the communication starts when all the map tasks are finished |
| **9. Communication** | The reduce worker reads its region from all the map workers by remote procedure calls. This is an **all-to-all communication** and a bottleneck of the system |
| **10. Sorting and grouping** | The reduce worker sorts its data by the key and groups the same keys |
| **11. Reduce function** | It works on each unique key with its set of values and stores the results in the output files |

:::note Example 2 (The combiner saves traffic)
**Question.** A map worker has read a text with 10,000 words, but only 800 different words. How many pairs are sent over the network with and without a combiner? With R = 4, to which reduce task does a key with hash value 2027 go?

**Solution.** Without a combiner: **10,000** pairs (word, 1). With a combiner: one pair (word, count) for each different word = **800**. So 92 percent of the traffic is saved.

2027 mod 4 = **3**, so it goes to reduce task 3 (the tasks are numbered 0 to 3). All the map workers use the same function, so the same word always goes to the same task.
:::

**Compute-data affinity.** MapReduce was first implemented at Google as a C++ library together with GFS. GFS splits files into fixed-size blocks (chunks) of **64 MB** and stores copies of them in the cluster. MapReduce splits the input in blocks of the same size and runs the Map function **on the node that holds the block**. The code is sent to the data and not the data to the code, because the code is small.

## 5.2.3 Twister and iterative MapReduce

Many problems in data mining and science repeat the same step again and again: k-means clustering, PageRank. In classic MapReduce every iteration reads the data from the disk and writes the result to the disk. MPI keeps the data in memory and sends only the small changes, so it is much faster.

**Two sources of overhead in MapReduce:** (1) reading and writing **files** between the steps, and (2) sending **all** the data and not only the changed part (the δ flow).

:::fig Twister: iterative MapReduce
type: draw
size: 460 130
poly 22 100 118 100 118 124 22 124 thin fill=grey
text 70 113.8 "Configure:" center size=7
text 70 105.2 "static data" center size=7
poly 148 100 232 100 232 124 148 124 thin fill=blue
text 190 109.3 "Map" center bold size=7.6
poly 148 52 232 52 232 76 148 76 thin fill=green
text 190 61.3 "Reduce" center bold size=7.6
poly 148 7 232 7 232 29 148 29 thin fill=cream
text 190 15.3 "Combine" center bold size=7.4
arrow 119 112 147 112 navy
arrow 190 99 190 77 navy
arrow 190 51 190 30 navy
pline 233.0 18 276.0 18 276.0 112 red
arrow 276 112 233 112 red
text 282 65.4 "small variable data" left size=7.2
text 282 56.4 "for the next iteration" left size=7.2
text 70 77.4 "stays in memory" center size=7
text 282 111.4 "the tasks stay alive," left size=7.2
text 282 102.4 "no start for each round" left size=7.2
text 282 17.4 "stop when the result is good" left size=7.2
:::

**Twister (iterative MapReduce)** solves both:

- It keeps **long-running map and reduce tasks**, which are not started again in every iteration.
- It separates the **static data**, which never changes and stays in memory (configure), from the **variable data** (the δ flow), which is sent in every round.
- It sends the intermediate data **directly** from map to reduce through a publish-subscribe network, and not through files.
- It has a **Combine** phase to collect the result and decide on the next iteration.

The price is that fault tolerance is weaker than in Hadoop, where every step is saved on the disk. For k-means on large data, Twister is much faster than Hadoop and near to MPI.

## 5.2.4 Hadoop library from Apache

**Hadoop** is an **open-source implementation of MapReduce in Java** (Google used C++) by Apache. It uses the **Hadoop Distributed File System (HDFS)** as its internal layer. So Hadoop has two layers: the **MapReduce engine** (the computation engine) on top of **HDFS** (the data storage manager).

**HDFS architecture.** HDFS is a distributed file system inspired by GFS. It has a **master/slave architecture**: one **NameNode** (master) and many **DataNodes** (slaves, usually one in each node). To store a file, HDFS splits it into fixed-size **blocks** (64 MB by default at first) and stores them on the DataNodes. The NameNode decides the mapping of the blocks to the DataNodes and manages the **metadata**: the namespace and the locations.

:::fig HDFS: the blocks are copied on several DataNodes
type: draw
size: 460 138
poly 165 107.6 295 107.6 295 131.6 165 131.6 thin fill=pink
text 230 121.4 "NameNode (master)" center size=7
text 230 112.8 "metadata" center size=7
poly 17 108.6 87 108.6 87 130.6 17 130.6 thin fill=blue
text 52 116.9 "Client" center bold size=7.4
arrow 88 123.6 164 123.6 navy
arrow 164 114.6 88 114.6 navy
text 126 126 "where?" center size=6.6
poly 14 27.6 94 27.6 94 71.6 14 71.6 thin fill=white
text 54 57 "DataNode 1" center bold size=6.8
poly 22 34.1 52 34.1 52 49.1 22 49.1 thin fill=blue
text 37 39.2 "B1" center size=6.8
poly 56 34.1 86 34.1 86 49.1 56 49.1 thin fill=green
text 71 39.2 "B2" center size=6.8
arrow 62 72.6 177.2 106.6 thin
poly 102 27.6 182 27.6 182 71.6 102 71.6 thin fill=white
text 142 57 "DataNode 2" center bold size=6.8
poly 110 34.1 140 34.1 140 49.1 110 49.1 thin fill=blue
text 125 39.2 "B1" center size=6.8
poly 144 34.1 174 34.1 174 49.1 144 49.1 thin fill=cream
text 159 39.2 "B3" center size=6.8
arrow 150 72.6 203.6 106.6 thin
poly 278 27.6 358 27.6 358 71.6 278 71.6 thin fill=white
text 318 57 "DataNode 3" center bold size=6.8
poly 286 34.1 316 34.1 316 49.1 286 49.1 thin fill=blue
text 301 39.2 "B1" center size=6.8
poly 320 34.1 350 34.1 350 49.1 320 49.1 thin fill=green
text 335 39.2 "B2" center size=6.8
arrow 310 72.6 256.4 106.6 thin
poly 366 27.6 446 27.6 446 71.6 366 71.6 thin fill=white
text 406 57 "DataNode 4" center bold size=6.8
poly 374 34.1 404 34.1 404 49.1 374 49.1 thin fill=green
text 389 39.2 "B2" center size=6.8
poly 408 34.1 438 34.1 438 49.1 408 49.1 thin fill=cream
text 423 39.2 "B3" center size=6.8
arrow 398 72.6 282.8 106.6 thin
pline 8.0 77.6 188.0 77.6 188.0 19.6 8.0 19.6 8.0 77.6 dash
pline 272.0 77.6 452.0 77.6 452.0 19.6 272.0 19.6 272.0 77.6 dash
text 98 7 "rack 1" center size=7
text 362 7 "rack 2" center size=7
arrow 46 108.6 46 73.6 red
text 40 91 "data" right size=6.6
text 360 97 "heartbeat, block report" center size=6.8
:::

**HDFS features:**

- **Fault tolerance.** Hardware failure is the normal case and not an exception.
  - Block replication: every block is stored in many DataNodes. The **replication factor** is three by default.
  - Replica placement: one copy is on the node of the writer, and the others are placed so that **at least two racks** have a copy. So the data survives the failure of a whole rack, and the traffic between the racks stays small.
  - Heartbeat and block report: each DataNode sends them periodically to the NameNode. A heartbeat says "I am working"; a block report lists all the blocks on the DataNode. The NameNode makes new copies if a DataNode is silent.
- **High throughput access to large data sets.** HDFS is for batch processing and not for interactive use. The block size is large, so that the metadata is small and the streaming reads are fast.

**HDFS operations:**

- **Reading a file.** The client sends an "open" request to the NameNode to get the location of the blocks. For each block the NameNode returns the addresses of the DataNodes with a copy. The client reads the block from the **closest** DataNode, and then goes on to the next block.
- **Writing to a file.** The client sends a "create" request to the NameNode. If the file does not exist, the NameNode lets the client write. The first block goes to an internal **data queue**. A data streamer writes it to the first DataNode, which **forwards it to the second, and the second to the third** (a pipeline). Acknowledgments come back in the reverse direction. Then the next block is written.

:::note Example 3 (Blocks and replicas)
**Question.** A file of 200 MB is stored in HDFS with a block size of 64 MB and a replication factor of 3. How many blocks, how many replicas and how much disk space are needed? How many Map tasks will a job on this file have?

**Solution.** 200/64 = 3.125, so there are **4 blocks**: 64, 64, 64 and 8 MB. The last block takes only 8 MB.

Replicas = 4 × 3 = **12**. Disk space = 200 × 3 = **600 MB**. One Map task is made for each block: **4 Map tasks**.
:::

**Architecture of MapReduce in Hadoop.** The MapReduce engine also has a master/slave architecture: one **JobTracker** (master) and many **TaskTrackers** (slaves). The JobTracker manages the jobs, monitors them and assigns the tasks. The TaskTrackers run the map and reduce tasks. Each TaskTracker has a number of **slots**, for example 2 CPUs with 4 threads each give 8 slots. One map task processes one data block. (From Hadoop 2 the same work is done by the **ResourceManager and NodeManagers** of YARN.)

:::fig Running a job in Hadoop (numbers: the four steps)
type: draw
size: 460 120
poly 10 63 102 63 102 103 10 103 thin fill=blue
text 56 84.7 "User node" center size=7.2
text 56 76.1 "runJob(conf)" center size=7.2
poly 158 63 262 63 262 103 158 103 thin fill=pink
text 210 84.6 "JobTracker" center bold size=7.4
text 210 76 "(master)" center bold size=7.4
poly 158 7 262 7 262 31 158 31 thin fill=grey
text 210 16.5 "HDFS: splits, job JAR" center size=7
arrow 103 91 157 91 navy
text 130 93.4 "1 submit" center size=6.8
arrow 66 62 156 25 navy
text 92 30.4 "1 copy files" center size=6.8
poly 314 80 454 80 454 114 314 114 thin fill=white
text 384 100.4 "TaskTracker 1" center bold size=7
poly 322 83.5 382 83.5 382 96.5 322 96.5 thin fill=green
text 352 87.8 "JVM: map" center size=6.2
poly 386 83.5 446 83.5 446 96.5 386 96.5 thin fill=cream
text 416 87.8 "JVM: reduce" center size=6.2
poly 314 36 454 36 454 70 314 70 thin fill=white
text 384 56.4 "TaskTracker 2" center bold size=7
poly 322 39.5 382 39.5 382 52.5 322 52.5 thin fill=green
text 352 43.8 "JVM: map" center size=6.2
poly 386 39.5 446 39.5 446 52.5 386 52.5 thin fill=cream
text 416 43.8 "JVM: reduce" center size=6.2
arrow 263 91 313 99 navy
text 286 99.4 "2 assign" center size=6.8
arrow 313 91 263 83 red
text 292 72.4 "4 heartbeat" center size=6.8
arrow 263 21 313 43 navy
text 300 18.4 "3 get and execute" left size=6.8
:::

**Running a job in Hadoop.** Three components take part: the **user node, the JobTracker and the TaskTrackers**. The function runJob(conf) starts it.

1. **Job submission.** The user node asks the JobTracker for a new **job ID** and computes the **input file splits**. It copies the job's JAR file, the configuration file and the splits to the JobTracker's file system, and calls submitJob( ).
2. **Task assignment.** The JobTracker creates **one map task for each split** and gives the map tasks to the TaskTrackers, taking care of the **data localization**. The number of reduce tasks is fixed by the user.
3. **Task execution.** The TaskTracker copies the job JAR file, and starts a **Java virtual machine** to run the map or reduce task.
4. **Task running check.** Each TaskTracker sends **heartbeat** messages to the JobTracker. They tell that it is alive and whether it is ready for a new task.

## 5.2.5 Dryad and DryadLINQ

**Dryad** (Microsoft) is **more flexible than MapReduce**, because the data flow is not fixed: the user can define it. A Dryad program is a **directed acyclic graph (DAG)**. The **vertices** are the computation engines (programs), and the **edges** are the communication channels between them: files, TCP pipes or shared memory.

:::fig Dryad: a job is a directed acyclic graph
type: draw
size: 460 134.6
poly 15 106.6 105 106.6 105 128.6 15 128.6 thin fill=pink
text 60 115 "Job manager" center bold size=7.2
poly 15 71.6 105 71.6 105 91.6 15 91.6 thin fill=cream
text 60 79.1 "Name server" center size=7
poly 5 28.6 55 28.6 55 54.6 5 54.6 thin fill=green
text 30 43.5 "daemon" center size=6.6
text 30 34.9 "vertex" center size=6.6
arrow 60 71.6 30 55.6 thin
poly 65 28.6 115 28.6 115 54.6 65 54.6 thin fill=green
text 90 43.5 "daemon" center size=6.6
text 90 34.9 "vertex" center size=6.6
arrow 60 71.6 90 55.6 thin
text 60 13 "(a) control" center bold size=7.2
arrow 180 40.6 180 62.6 navy
arrow 180 40.6 232.8 62.6 navy
arrow 240 40.6 187.2 62.6 navy
arrow 240 40.6 292.8 62.6 navy
arrow 300 40.6 247.2 62.6 navy
arrow 300 40.6 300 62.6 navy
arrow 180 80.6 232.8 102.6 navy
arrow 240 80.6 240 102.6 navy
arrow 300 80.6 247.2 102.6 navy
circle 180 31.6 9 thin fill=blue
text 180 26.6 "V" center bold size=6.8
circle 240 31.6 9 thin fill=blue
text 240 26.6 "V" center bold size=6.8
circle 300 31.6 9 thin fill=blue
text 300 26.6 "V" center bold size=6.8
circle 180 71.6 9 thin fill=green
text 180 66.6 "V" center bold size=6.8
circle 240 71.6 9 thin fill=green
text 240 66.6 "V" center bold size=6.8
circle 300 71.6 9 thin fill=green
text 300 66.6 "V" center bold size=6.8
circle 240 111.6 9 thin fill=cream
text 240 106.6 "V" center bold size=6.8
text 240 7 "(b) job graph: vertices and channels" center bold size=7.2
text 330 107 "output" left size=7
arrow 326 111.6 252 111.6 thin
text 330 27 "input files" left size=7
text 330 69 "a channel is a file," left size=7
text 330 60 "a TCP pipe or memory" left size=7
:::

- The **job manager** builds the graph of the job and schedules the vertices on the cluster.
- The **name server** gives the list of the available computers and their network positions.
- A **daemon** runs on each computer and starts the vertex programs on behalf of the job manager.
- **Fault tolerance:** if a vertex fails, it is run again on another computer, because the graph is acyclic. If a channel is broken, the vertex that produced it is run again.
- Dryad lets the user build a graph like the **2D pipe** of a UNIX shell: several processes at each stage.

**DryadLINQ** is built on top of Dryad. It makes it possible for **ordinary programmers** to use large-scale distributed cluster computing. It joins Dryad and **.NET LINQ** (Language Integrated Query). The steps are: (1) a .NET application runs and creates an expression object; it is not executed yet; (2) the application calls a method such as ToDryadTable, which hands over the object; (3) DryadLINQ **compiles** the expression to a distributed execution plan; (4) it starts a Dryad job manager; (5) the manager creates the job graph and the vertices; (6) each vertex runs its program; (7) the results are written to the output tables; (8) the control goes back to DryadLINQ, which gives an iterator; (9) the application reads the results as .NET objects.

## 5.2.6 Sawzall and Pig Latin high-level languages

**Sawzall** was made by Rob Pike and others at Google. It is a **scripting language** on top of MapReduce for the parallel analysis of very large data sets of log records. A program works in two phases: first the **filters** work on each record (like Map) and **emit** values, then the **aggregators** (tables: sum, maximum, sample) collect them (like Reduce). The programs are about 10 to 20 times shorter than the same MapReduce programs.

```
count: table sum of int;
total: table sum of float;
x: float = input;
emit count <- 1;
emit total <- x;
```

**Pig Latin** was developed by Yahoo!. It is a **high-level data flow language** on top of Hadoop. It lies between SQL (declarative) and MapReduce (procedural). Its compiler translates a program into a series of MapReduce jobs.

| | Sawzall | Pig Latin | DryadLINQ |
|---|---|---|---|
| **Origin** | Google | Yahoo! | Microsoft |
| **Data model** | Google protocol buffer or basic | Atom, tuple, bag, map | Partitioned file |
| **Typing** | Static | Dynamic | Static |
| **Category** | Interpreted | Compiled | Compiled |
| **Programming style** | Imperative | Procedural: a sequence of declarative steps | Imperative and declarative |
| **Similarity to SQL** | Least | Moderate | A lot |
| **Extensibility (user-defined functions)** | No | Yes | Yes |
| **Execution model** | Record operations + fixed aggregations | A sequence of MapReduce operations | DAGs |

**Data types of Pig Latin:** **atom** (one value: 'Asha'), **tuple** (a sequence of fields: (Asha, 8)), **bag** (a collection of tuples), **map** (data items with their keys).

**Operators:** LOAD (read data), STORE (write data), FILTER (take the records that satisfy a condition), FOREACH … GENERATE (process every record), GROUP (collect the records with the same key), JOIN, ORDER, DISTINCT, UNION, CROSS, LIMIT, DUMP.

:::note Example 4 (A Pig Latin program)
**Question.** The file "visits" has the fields user, url and time. Find the number of visits to each page by time after 10, and store the result.

**Solution.** Each line makes a new relation from the earlier one.

```
v = LOAD 'visits' AS (user, url, time);
f = FILTER v BY time > 10;
g = GROUP f BY url;
c = FOREACH g GENERATE group, COUNT(f);
STORE c INTO 'result';
```

FILTER and the first part of GROUP are done in the Map tasks; COUNT is done in the Reduce tasks.
:::

## 5.2.7 Mapping applications to parallel and distributed systems

Geoffrey Fox divided the applications into classes according to their structure.

| Category | Class | Description | Machine |
|---|---|---|---|
| **1** | Synchronous | Every step is done at the same time on all the data, as in SIMD | SIMD machines |
| **2** | Loosely synchronous (BSP) | Each process computes on its own and they communicate at times | MPI on clusters, MIMD |
| **3** | Asynchronous | Search, as in chess; integer programming; shared memory | Shared memory |
| **4** | Pleasingly parallel | The parts are independent | Grids and clouds |
| **5** | Metaproblems | Coarse-grained combinations of the classes 1 to 4 | Grids with workflow |
| **6** | **MapReduce++ (Twister)** | File-to-file operations in four subcategories: map only, map and reduce, iterative map and reduce, and MPI extensions | Data-intensive clouds |

# 5.3 Programming Support of Google App Engine

## 5.3.1 Programming the Google App Engine

GAE supports two programming languages well: **Java** and **Python**. The client environment has an **Eclipse plug-in** for Java to debug the GAE program on the own machine, and the **Google Web Toolkit (GWT)** for web application developers. Python is used with frameworks such as **Django and CherryPy**, and Google's own **webapp**.

:::fig Programming environment of Google App Engine
type: draw
size: 460 119
poly 14 28 106 28 106 98 14 98 thin fill=white
text 60 82.4 "Developer" center bold size=7.2
poly 20 61.5 100 61.5 100 76.5 20 76.5 thin fill=blue
text 60 66.6 "SDK, Eclipse" center size=6.6
poly 20 39.5 100 39.5 100 54.5 20 54.5 thin fill=blue
text 60 44.6 "Java, Python" center size=6.6
arrow 107 63 139 63 navy
text 123 66.4 "upload" center size=6.4
poly 140 7 336 7 336 113 140 113 thin fill=white
text 238 98.4 "Google App Engine" center bold size=7.4
poly 149 75.5 235 75.5 235 90.5 149 90.5 thin fill=green
text 192 80.6 "web requests" center size=6.6
poly 241 75.5 327 75.5 327 90.5 241 90.5 thin fill=green
text 284 80.6 "task queue, cron" center size=6.6
poly 149 53.5 235 53.5 235 68.5 149 68.5 thin fill=cream
text 192 58.6 "data store" center size=6.6
poly 241 53.5 327 53.5 327 68.5 241 68.5 thin fill=cream
text 284 58.6 "Memcache" center size=6.6
poly 149 31.5 235 31.5 235 46.5 149 46.5 thin fill=cream
text 192 36.6 "Blobstore" center size=6.6
poly 241 31.5 327 31.5 327 46.5 241 46.5 thin fill=lav
text 284 36.6 "URL Fetch, Mail" center size=6.6
poly 149 13.5 327 13.5 327 28.5 149 28.5 thin fill=lav
text 238 18.6 "Google Accounts, quota" center size=6.6
poly 366 77 446 77 446 97 366 97 thin fill=blue
text 406 84.4 "Users" center bold size=7.2
arrow 365 87 337 85 navy
poly 366 24 446 24 446 50 366 50 thin fill=grey
text 406 38.9 "Company" center size=6.6
text 406 30.3 "intranet (SDC)" center size=6.6
arrow 337 39 365 37 navy
:::

**Data store.** There are strong features for storing and accessing data.

- It is a **NOSQL data management system** for **entities** of at most 1 MB, which are labeled by a set of schema-less **properties**. Queries can find the entities of a given kind, filtered and sorted by the values of the properties.
- Java has the **JDO and JPA** interfaces; Python has an SQL-like language, **GQL**.
- The data store is **strongly consistent** and uses **optimistic concurrency control**. Several operations can be done in one **transaction** on the entities of one **entity group**.
- **Memcache** is an in-memory key-value cache that gives a much better performance.
- **Blobstore** is for large files, with a size limit of 2 GB.

**Services to reach the outside world:**

| Service | Use |
|---|---|
| **Secure Data Connection (SDC)** | Connects the intranet of a company with an external GAE application |
| **URL Fetch** | Gets web resources through HTTP and HTTPS |
| **Google Data API** | Access to Maps, Calendar, Docs, YouTube and others |
| **Google Accounts** | User authentication with an existing account |
| **Mail, Images** | To send e-mail; to change and combine images |
| **Cron, task queues** | Jobs at fixed times; background work that is outside of a web request |
| **Quota** | The use of resources has a limit, so that no application can hurt the others; below the quota it is free |

A small web program for GAE in Python:

```
from flask import Flask
app = Flask(__name__)

@app.route("/")
def hello():
    return "Hello from App Engine"
```

With the file app.yaml that names the runtime, the command *gcloud app deploy* uploads it. The platform starts more instances when the traffic grows; the developer writes nothing for it.

## 5.3.2 Google File System (GFS)

GFS was built as the fundamental storage service for Google's search engine, which has to keep very large amounts of data on cheap and unreliable computers.

**Design assumptions:** the failure of components is **normal**; the files are **huge** (100 MB to several GB, and many of them); the files are mostly changed by **appending** new data and not by overwriting; the reads are large and streaming; a **high sustained bandwidth** is more important than low latency. So the design uses a **block size of 64 MB**, a reliability by **three replicas** of each chunk, and a **single master** that keeps all the metadata.

:::fig Architecture of the Google File System
type: draw
size: 460 118
poly 18 84 114 84 114 110 18 110 thin fill=blue
text 66 98.8 "Application," center size=7
text 66 90.2 "GFS client" center size=7
poly 225 82 375 82 375 112 225 112 thin fill=pink
text 300 98.8 "GFS master:" center size=7
text 300 90.2 "namespace, chunk locations" center size=7
arrow 115 103 224 103 navy
arrow 224 91 115 91 navy
text 170 105.4 "file name, chunk index" center size=6.6
text 170 77.4 "handle, locations" center size=6.6
poly 101 7 199 7 199 47 101 47 thin fill=white
text 150 34.4 "chunk server 1" center bold size=6.8
poly 111 14.5 133 14.5 133 27.5 111 27.5 thin fill=green
text 122 18.8 "C1" center size=6.2
poly 139 14.5 161 14.5 161 27.5 139 27.5 thin fill=cream
text 150 18.8 "C2" center size=6.2
poly 167 14.5 189 14.5 189 27.5 167 27.5 thin fill=cream
text 178 18.8 "C4" center size=6.2
arrow 259.4 81 160 49 thin
poly 217 7 315 7 315 47 217 47 thin fill=white
text 266 34.4 "chunk server 2" center bold size=6.8
poly 227 14.5 249 14.5 249 27.5 227 27.5 thin fill=green
text 238 18.8 "C1" center size=6.2
poly 255 14.5 277 14.5 277 27.5 255 27.5 thin fill=cream
text 266 18.8 "C3" center size=6.2
poly 283 14.5 305 14.5 305 27.5 283 27.5 thin fill=cream
text 294 18.8 "C4" center size=6.2
arrow 300 81 276 49 thin
poly 333 7 431 7 431 47 333 47 thin fill=white
text 382 34.4 "chunk server 3" center bold size=6.8
poly 343 14.5 365 14.5 365 27.5 343 27.5 thin fill=green
text 354 18.8 "C1" center size=6.2
poly 371 14.5 393 14.5 393 27.5 371 27.5 thin fill=cream
text 382 18.8 "C2" center size=6.2
poly 399 14.5 421 14.5 421 27.5 399 27.5 thin fill=cream
text 410 18.8 "C3" center size=6.2
arrow 340.6 81 392 49 thin
pline 56.0 83 56.0 27 red
arrow 56 27 99 27 red
text 60 52.4 "data" left size=7
text 372 66.4 "control, heartbeat" left size=6.8
line 199 27 217 27 red
line 315 27 333 27 red
:::

- **Master:** it stores the namespace, the file-to-chunk mapping and the locations of the chunks. It is the single control, but **the data does not pass through the master**, so it is not a bottleneck. A **shadow master** takes over when it fails.
- **Chunk servers:** they store the chunks as Linux files.
- **No data cache:** streaming through huge files has little benefit from caching.
- **Snapshot** and **record append** operations are added to the usual create, delete, open, close, read and write.

**Steps of a write (data mutation):**

1. The client asks the master which chunk server holds the **lease** (the primary) and where the other replicas are.
2. The master replies with the **primary** and the **secondary** replicas. The client caches this.
3. The client **pushes the data to all the replicas**, in any order.
4. When all the replicas have the data, the client sends a **write request** to the primary. The primary gives a serial number to each mutation.
5. The primary forwards the write request to the secondaries. They apply the mutations **in the same order**.
6. The secondaries reply to the primary that they have finished.
7. The primary replies to the client. In case of an error, the client repeats the steps.

The **data flow is separated from the control flow**, so the network is used well.

## 5.3.3 BigTable, Google's NOSQL system

**BigTable** gives a service for storing and retrieving **structured and semistructured data**: web pages, per-user data, geographic locations. The scale is very large: billions of URLs with many versions, hundreds of millions of users. A commercial DBMS is too costly and does not scale to this.

**Data model.** BigTable is a **distributed multilevel map**: fault tolerant and persistent. A value is found by three things:

```
(row: string, column: string, time: int64)  ->  string
```

- **Row:** the name can be any string, up to 64 KB. The data is stored in the **lexicographic order of the rows**. The reading or writing of one row is **atomic**.
- **Column:** the name has two parts: **family:qualifier**. A table has a small number of families, and any number of columns.
- **Timestamp:** it keeps several versions of the same cell. Old versions are removed by a garbage collection rule.

:::fig BigTable: data model and tablet location
type: draw
size: 460 129
text 110 117 "(a) data model" center bold size=7.2
poly 18 92.1 80 92.1 80 107.1 18 107.1 thin fill=grey
text 49 97.3 "row" center bold size=6.4
poly 80 92.1 140 92.1 140 107.1 80 107.1 thin fill=grey
text 110 97.3 "contents:" center bold size=6.4
poly 140 92.1 200 92.1 200 107.1 140 107.1 thin fill=grey
text 170 97.3 "anchor:cnn" center bold size=6.4
poly 18 77.1 80 77.1 80 92.1 18 92.1 thin fill=blue
text 49 82.4 "com.cnn.www" center size=6.2
poly 80 77.1 140 77.1 140 92.1 80 92.1 thin fill=white
text 110 82.4 "t3, t5, t6" center size=6.2
poly 140 77.1 200 77.1 200 92.1 140 92.1 thin fill=white
text 170 82.4 "t9: CNN" center size=6.2
poly 18 62.1 80 62.1 80 77.1 18 77.1 thin fill=blue
text 49 67.4 "com.site.a" center size=6.2
poly 80 62.1 140 62.1 140 77.1 80 77.1 thin fill=white
text 110 67.4 "t2" center size=6.2
poly 140 62.1 200 62.1 200 77.1 140 77.1 thin fill=white
poly 18 47.1 80 47.1 80 62.1 18 62.1 thin fill=blue
text 49 52.4 "in.ac.vtu" center size=6.2
poly 80 47.1 140 47.1 140 62.1 80 62.1 thin fill=white
text 110 52.4 "t4, t8" center size=6.2
poly 140 47.1 200 47.1 200 62.1 140 62.1 thin fill=white
pline 203.0 91.6 208.0 91.6 208.0 62.6 203.0 62.6 red
text 109 31 "rows in order; a range of rows = one tablet" center size=6.8
text 350 117 "(b) finding a tablet" center bold size=7.2
poly 234 76.6 290 76.6 290 98.6 234 98.6 thin fill=pink
text 262 89.5 "Chubby" center size=6.6
text 262 80.9 "file" center size=6.6
poly 306 76.6 362 76.6 362 98.6 306 98.6 thin fill=cream
text 334 89.5 "root" center size=6.6
text 334 80.9 "tablet" center size=6.6
poly 375 94.6 437 94.6 437 112.6 375 112.6 thin fill=cream
text 406 101.4 "METADATA" center size=6.2
arrow 363 87.6 374 103.6 navy
poly 375 64.6 437 64.6 437 82.6 375 82.6 thin fill=cream
text 406 71.4 "METADATA" center size=6.2
arrow 363 87.6 374 73.6 navy
arrow 291 87.6 305 87.6 navy
poly 309 23.6 351 23.6 351 43.6 309 43.6 thin fill=blue
text 330 35.7 "user" center size=6.2
text 330 27.1 "tablet" center size=6.2
arrow 396 64.6 330 44.6 navy
poly 359 23.6 401 23.6 401 43.6 359 43.6 thin fill=blue
text 380 35.7 "user" center size=6.2
text 380 27.1 "tablet" center size=6.2
arrow 406 64.6 380 44.6 navy
poly 409 23.6 451 23.6 451 43.6 409 43.6 thin fill=blue
text 430 35.7 "user" center size=6.2
text 430 27.1 "tablet" center size=6.2
arrow 416 64.6 430 44.6 navy
text 350 7 "the client keeps the places in its cache" center size=6.8
:::

**Tablets.** A large table is broken into **tablets** at row boundaries. A tablet holds a contiguous range of rows, about **100 to 200 MB**. One machine serves about 100 tablets. This gives a fast recovery and a fine-grained load balancing.

**Structure of the system.** A cell of BigTable has a **BigTable master** (metadata operations and load balancing), many **tablet servers** (which serve the data), and the **BigTable client library**. It is built on other parts of the Google cloud: the **scheduler** (monitoring, failover), **GFS** (stores the tablet state, in files called SSTables), **Chubby** (holds the metadata and the election of the master) and **MapReduce** (often used to read and write the data).

**Tablet location hierarchy.** It has three levels: a file in **Chubby** gives the location of the **root tablet**; the root tablet gives the locations of all the **METADATA tablets**; each METADATA tablet gives the locations of a set of **user tablets**. The client keeps the locations in a cache.

## 5.3.4 Chubby, Google's distributed lock service

**Chubby** gives a **coarse-grained locking service**. It can store small files inside Chubby storage, which gives a simple namespace as a file system tree. The files are much smaller than the huge files in GFS.

- A **Chubby cell** usually has **five servers**. Each has the same file system namespace. They use the **Paxos agreement protocol**, so the system is very reliable even if some servers fail.
- The servers elect a **master**. The **clients** use the Chubby library to talk to the servers in the cell.
- It is used for the **election of the primary** among several replicas: GFS and BigTable use it to elect the master. It is also a name service.

# 5.4 Programming on Amazon AWS and Microsoft Azure

## 5.4.1 Programming on Amazon EC2

Amazon was the first company to introduce **VMs in application hosting**. The customers can **rent VMs in place of physical machines** to run their own applications. With VMs, the customers can load any software of their choice. The **elastic** feature: they can create, launch and terminate server instances as needed and pay by the time for the active servers.

**Amazon Machine Images (AMI)** are the templates of preconfigured VMs with an OS such as Linux or Windows and additional software.

| Type of AMI | Definition |
|---|---|
| **Private AMI** | Images created by you, which are private by default. You can allow other users to launch them |
| **Public AMI** | Images created by users and given to the AWS community, so anyone can launch and use them |
| **Paid AMI** | Images with specific functions that can be launched by anyone who pays for each hour of use, on top of the charges of AWS |

:::fig Execution environment of Amazon EC2
type: draw
size: 460 130.6
poly 14 98.6 90 98.6 90 124.6 14 124.6 thin fill=blue
text 52 113.4 "1 create" center size=7
text 52 104.8 "an AMI" center size=7
arrow 91 111.6 105 111.6 navy
poly 106 98.6 182 98.6 182 124.6 106 124.6 thin fill=blue
text 144 113.4 "2 create" center size=7
text 144 104.8 "key pair" center size=7
arrow 183 111.6 197 111.6 navy
poly 198 98.6 274 98.6 274 124.6 198 124.6 thin fill=blue
text 236 113.4 "3 configure" center size=7
text 236 104.8 "security group" center size=7
arrow 275 111.6 289 111.6 navy
poly 290 98.6 366 98.6 366 124.6 290 124.6 thin fill=green
text 328 109.1 "4 launch" center size=7
poly 153 22.6 383 22.6 383 76.6 153 76.6 thin fill=white
text 268 65 "instances in a zone" center bold size=7
poly 161 33.6 207 33.6 207 53.6 161 53.6 thin fill=green
text 184 41.1 "VM" center size=7
poly 217 33.6 263 33.6 263 53.6 217 53.6 thin fill=green
text 240 41.1 "VM" center size=7
poly 273 33.6 319 33.6 319 53.6 273 53.6 thin fill=green
text 296 41.1 "VM" center size=7
poly 329 33.6 375 33.6 375 53.6 329 53.6 thin fill=green
text 352 41.1 "VM" center size=7
arrow 328 97.6 328 78.6 navy
poly 34 37.6 118 37.6 118 61.6 34 61.6 thin fill=lav
text 76 51.5 "public, private" center size=6.8
text 76 42.9 "or paid AMI" center size=6.8
arrow 119 49.6 151 49.6 navy
poly 395 37.6 445 37.6 445 61.6 395 61.6 thin fill=cream
text 420 51.5 "EBS" center size=6.8
text 420 42.9 "volume" center size=6.8
line 384 49.6 395 49.6 navy
text 268 7 "inbound traffic passes the firewall of the security group" center size=6.8
arrow 268 16.6 268 21.6 navy
:::

**Steps to run an instance:**

1. **Create an AMI** or choose one.
2. **Create a key pair.** The private key stays with the user and is used for the login.
3. **Configure the firewall (security group):** for example, allow only the ports 22 and 80.
4. **Launch** the instance, and choose its type and the zone.
5. Connect, use it, and **terminate** it at the end, so that the charges stop.

**Instance classes:** **standard** instances for most applications; **micro** instances for low-throughput applications at a low cost; **high-memory** instances for databases; **high-CPU** instances for compute-intensive work; **cluster compute** instances for HPC with a fast network (10 Gigabit Ethernet). The power was measured in **ECU** (EC2 compute units): one ECU was equal to a 1.0 to 1.2 GHz processor of 2007.

## 5.4.2 Amazon Simple Storage Service (S3)

**Amazon S3** gives a simple web services interface to **store and retrieve any amount of data, at any time, from anywhere on the web**. It gives the **object-oriented storage service**. The users access their objects through **SOAP** or **REST** with a browser or a client program. **SQS** is responsible for the reliable message service between two processes, even if the receiver is not running.

:::fig Amazon S3: buckets, keys and objects
type: draw
size: 460 105
poly 15 40 97 40 97 66 15 66 thin fill=blue
text 56 54.8 "User or" center size=7
text 56 46.2 "program" center size=7
poly 168 7 368 7 368 99 168 99 thin fill=white
text 268 84.4 "bucket: my-bucket" center bold size=7.4
poly 177 52 235 52 235 74 177 74 thin fill=cream
text 206 65 "key:" center size=6.4
text 206 56.4 "notes.pdf" center size=6.4
poly 240 52 360 52 360 74 240 74 thin fill=green
text 300 65 "object: value," center size=6.4
text 300 56.4 "metadata, access control" center size=6.4
arrow 236 63 239 63 navy
poly 177 16 235 16 235 38 177 38 thin fill=cream
text 206 29 "key:" center size=6.4
text 206 20.4 "photo.jpg" center size=6.4
poly 240 16 360 16 360 38 240 38 thin fill=green
text 300 29 "object: value," center size=6.4
text 300 20.4 "metadata, access control" center size=6.4
arrow 236 27 239 27 navy
arrow 98 61 167 69 navy
arrow 167 41 98 47 red
text 128 70.4 "PUT" center size=7
text 128 30.4 "GET" center size=7
text 420 50.4 "copies at" center size=7
text 420 41.4 "several places" center size=7
:::

- The fundamental operation unit is called an **object**. Each object is stored in a **bucket** and is retrieved by a unique **key** chosen by the developer. The bucket is the container of the object. The object has a **value, metadata and access control** information.
- From the view of the programmer, the storage is like a **very coarse-grained key-value pair**. Three web interfaces are enough: **PUT** (write), **GET** (read) and **DELETE**.

**Key features of S3:**

- It is **redundant through geographic dispersion**.
- It is designed for **99.999999999 percent durability** and **99.99 percent availability** of objects over a given year, with cheaper **reduced redundancy storage (RRS)**.
- It has **authentication mechanisms**: objects can be made private or public, and rights can be granted to specific users.
- It has per-object URLs and **ACLs** (access control lists).
- The default download protocol is HTTP; a **BitTorrent** protocol interface was given to lower the cost of large-scale distribution.
- The charge is per GB stored in a month, with data transfer out of the region charged separately. Transfer inside the same region to EC2 is free.

```
import boto3
s3 = boto3.client("s3")
s3.upload_file("notes.pdf", "my-bucket", "sem6/notes.pdf")
s3.download_file("my-bucket", "sem6/notes.pdf", "copy.pdf")
```

## 5.4.3 Amazon Elastic Block Store (EBS) and SimpleDB

**EBS** gives the **volume block interface** for saving and restoring the virtual images of EC2 instances. The status of an EC2 instance was lost when the instance was closed in the first version; with EBS the status is saved and survives. A volume is like a **distributed disk**: the user creates it (1 GB to 1 TB), **mounts** it to an EC2 instance, and uses it with a file system or as a raw disk. **Snapshots** save the volume incrementally to S3.

| Point | S3 | EBS |
|---|---|---|
| **Unit** | Object in a bucket | Block of a volume |
| **Interface** | Web (REST, SOAP) from anywhere | Disk mounted on an instance |
| **Sharing** | Many users at once | Normally one instance at a time |
| **Use** | Backups, pictures, web files | File systems, databases |

**SimpleDB** gives a **simplified data model** based on the relational one. The structured data is organized in **domains**. Each domain is a table; the **items** are the rows, and the **attributes** are the columns with the **values** in the cells. Unlike in a relational database, **one cell can have several values**, and no schema is fixed. It needs no administrator, and there are no joins. Like Azure Table, it is called a **"LittleTable"**: it is for a small amount of information, and BigTable is for big data. The newer service is **DynamoDB**.

## 5.4.4 Microsoft Azure programming support

Azure gives an **Azure fabric** that has virtualized hardware with a control environment of dynamic assignment of resources and fault tolerance. Programs are written for it as roles.

:::fig Programming environment of Microsoft Azure
type: draw
size: 460 116
poly 14 85 78 85 78 109 14 109 thin fill=lav
text 46 94.4 "Internet" center size=7.2
poly 96 84 180 84 180 110 96 110 thin fill=blue
text 138 98.7 "Web role" center size=7.2
text 138 90.1 "(IIS)" center size=7.2
poly 212 85 288 85 288 109 212 109 thin fill=cream
text 250 94.3 "Queue" center size=7.4
poly 321 84 411 84 411 110 321 110 thin fill=green
text 366 98.7 "Worker role" center size=7.2
text 366 90.1 "(background)" center size=7.2
arrow 79 101 95 101 navy
arrow 95 91 79 91 navy
arrow 181 97 211 97 navy
arrow 289 97 320 97 navy
poly 100 43 176 43 176 63 100 63 thin fill=cream
text 138 50.5 "Blobs" center size=7
poly 212 43 288 43 288 63 212 63 thin fill=cream
text 250 50.5 "Tables" center size=7
poly 328 43 404 43 404 63 328 63 thin fill=cream
text 366 50.5 "SQL Azure" center size=7
arrow 138 83 138 64 navy
arrow 350 83 266 64 navy
arrow 366 83 366 64 navy
arrow 334 85 178 59 thin
poly 35 7 425 7 425 27 35 27 thin fill=pink
text 230 14.4 "Azure fabric: virtual machines, fabric controller, load balancing" center size=7.2
:::

- **Web role:** it runs the front end under the **IIS** web server and answers HTTP requests.
- **Worker role:** it does the background computation. It gets its work from a **queue**.
- **VM role:** the user gives an own VM image (Windows Server).
- Each role has methods: **OnStart( )** for the start, **OnStop( )** for a clean shutdown and **Run( )** for the main work. The number of the instances of a role is given in the configuration.
- The fabric controller assigns the roles to the machines, does the load balancing and restarts a failed role. Debug traces and performance data are collected by the diagnostics.

**Storage of Azure:**

| Service | Description |
|---|---|
| **SQL Azure** | The SQL Server as a service; access by the usual tools |
| **Blobs** | Arranged in three levels: **Account → Containers → Page or block blobs**. Block blobs are for streaming data (up to 200 GB); page blobs are for random read and write (up to 1 TB) |
| **Azure drives** | A page blob used as an NTFS volume of a VM |
| **Tables** | For billions of entities without a fixed schema. An entity has at most 1 MB, up to 255 properties, and two keys: **PartitionKey** (the entities with the same value are stored together) and **RowKey** (the unique identity) |
| **Queues** | Reliable message delivery between the web and the worker roles. A message is at least once processed: if the worker fails, the message comes back to the queue after a **visibility timeout** |

All the storage services are replicated **three times** for fault tolerance, and can be accessed through **REST**.

:::note Example 5 (Why a queue between the roles?)
**Question.** In a photo web site, the user uploads a picture and the system makes three smaller copies. Design it with Azure roles. What happens when a worker fails in the middle?

**Solution.** The **web role** stores the picture as a **blob** and puts a message with its name in the **queue**. It answers the user at once. A **worker role** takes the message, makes the copies, stores them as blobs, writes a row in the **table**, and then deletes the message.

If the worker fails before it deletes the message, the message becomes visible again after the timeout and another worker does the job. So no picture is lost. When the queue grows, more worker instances are started. The work may be done twice, so it must be safe to repeat.
:::

# 5.5 Emerging Cloud Software Environments

## 5.5.1 Open-source Eucalyptus and Nimbus

**Eucalyptus** is a product of Eucalyptus Systems and was developed from a research project at the University of California, Santa Barbara. Its aim was to bring the cloud computing paradigm to academic supercomputers and clusters. It gives an **AWS-compliant EC2-based web service interface**, and also **Walrus**, which is like S3.

- **VM image management:** it stores the images in Walrus, its block storage system. As with AMIs, any user can bundle his own root file system, and upload and then register this image. It is uploaded into a user-defined bucket, and can be retrieved anytime from any availability zone.
- **Interfaces:** command-line tools, a graphical interface, and EC2 and S3 compatible web services.

**Nimbus** is a set of open-source tools that together give an **IaaS cloud solution**. It has a special web interface, **Nimbus Web**, to manage the users and the cloud. Its storage cloud **Cumulus** is compatible with the Amazon S3 REST API.

:::fig Nimbus cloud infrastructure
type: draw
size: 460 118
poly 11 79 101 79 101 101 11 101 thin fill=blue
text 56 87.5 "Nimbus Web" center size=7
poly 11 49 101 49 101 71 11 71 thin fill=blue
text 56 57.5 "EC2, WSRF clients" center size=7
poly 145 53 255 53 255 95 145 95 thin fill=pink
text 200 75.8 "Workspace service" center size=7
text 200 67.2 "(user interface)" center size=7
poly 287 57 373 57 373 91 287 91 thin fill=cream
text 330 75.9 "Workspace" center size=6.8
text 330 67.3 "resource manager" center size=6.8
arrow 102 88 144 80 navy
arrow 102 62 144 70 navy
arrow 256 74 286 74 navy
poly 399 92 449 92 449 112 399 112 thin fill=green
text 424 99.7 "VMM node" center size=6.4
arrow 374 80 398 102 navy
poly 399 64 449 64 449 84 399 84 thin fill=green
text 424 71.7 "VMM node" center size=6.4
arrow 374 74 398 74 navy
poly 399 36 449 36 449 56 399 56 thin fill=green
text 424 43.7 "VMM node" center size=6.4
arrow 374 68 398 46 navy
poly 145 7 255 7 255 29 145 29 thin fill=lav
text 200 15.5 "Cumulus (S3 style)" center size=7
arrow 200 52 200 30 navy
text 262 13.4 "keeps the images" left size=6.8
:::

| Strategy of Nimbus | Meaning |
|---|---|
| **Resource pool mode** (default) | The service has **direct control** of a pool of VM manager nodes and assumes it can start VMs |
| **Pilot mode** | The service makes requests to the cluster's **Local Resource Management System (LRMS)** to get a VM manager |

Nimbus implements the web service interfaces of **Amazon EC2**, so users can use clients made for the real EC2.

## 5.5.2 OpenNebula, Sector/Sphere and OpenStack

**OpenNebula** is an open-source toolkit that turns existing infrastructure into an IaaS cloud. It is designed to be flexible and modular.

- The **core** is a centralized component that manages the VM **full life cycle**: setting up networks for groups of VMs, and managing the storage.
- The **capacity manager (scheduler)** decides the place of the VMs; its default policy is a requirement/rank matchmaker.
- The **access drivers** give the basic operations of the monitoring, storage and virtualization services of the cluster. So it is not tied to one hypervisor.
- **Interfaces:** libvirt API, a CLI, and the cloud interfaces EC2 Query, OGC OCCI and vCloud. It can also join local machines with Amazon EC2 as a **hybrid cloud**.

**Sector/Sphere** is a software platform that supports **very large distributed data storage and simplified distributed data processing** over clusters of commodity hardware, in one data center or in several. **Sector** is the distributed file system: it can be deployed over wide area networks and uses a fast UDP-based protocol (UDT). **Sphere** is the parallel data processing framework on top of it: it applies **user-defined functions (UDF)** to the segments of the data in parallel. The processing is done at the place where the data is. The system has four components: the **security server**, the **master servers**, the **slave nodes** (they store and process) and the **client**. **Space** is a framework on top for column-based tables.

**OpenStack** was introduced by **Rackspace and NASA in July 2010**. It is an open-source community of developers and technologists. It gives scalable and secure cloud software for private and public clouds.

:::fig OpenStack: compute and storage
type: draw
size: 460 127
text 130 115 "Nova (compute)" center bold size=7.4
poly 85 86.6 175 86.6 175 104.6 85 104.6 thin fill=blue
text 130 93.1 "API server" center size=7
poly 25 56.6 235 56.6 235 74.6 25 74.6 thin fill=cream
text 130 63.1 "message queue (RabbitMQ)" center size=7
arrow 130 85.6 130 75.6 navy
poly 25.5 22.6 74.5 22.6 74.5 40.6 25.5 40.6 thin fill=green
text 50 29.2 "scheduler" center size=6.6
arrow 50 55.6 50 41.6 navy
poly 78.5 22.6 127.5 22.6 127.5 40.6 78.5 40.6 thin fill=green
text 103 29.2 "compute" center size=6.6
arrow 103 55.6 103 41.6 navy
poly 131.5 22.6 180.5 22.6 180.5 40.6 131.5 40.6 thin fill=green
text 156 29.2 "network" center size=6.6
arrow 156 55.6 156 41.6 navy
poly 184.5 22.6 233.5 22.6 233.5 40.6 184.5 40.6 thin fill=green
text 209 29.2 "volume" center size=6.6
arrow 209 55.6 209 41.6 navy
text 130 7 "controllers talk only by messages" center size=6.8
text 366 115 "Swift (object storage)" center bold size=7.4
poly 321 86.6 411 86.6 411 104.6 321 104.6 thin fill=blue
text 366 93.1 "proxy server" center size=7
poly 331 56.6 401 56.6 401 74.6 331 74.6 thin fill=lav
text 366 63.1 "ring" center size=7
arrow 366 85.6 366 75.6 navy
poly 276 20.6 316 20.6 316 38.6 276 38.6 thin fill=cream
text 296 27.2 "disk" center size=6.6
arrow 345 55.6 296 39.6 navy
poly 323 20.6 363 20.6 363 38.6 323 38.6 thin fill=cream
text 343 27.2 "disk" center size=6.6
arrow 359.1 55.6 343 39.6 navy
poly 370 20.6 410 20.6 410 38.6 370 38.6 thin fill=cream
text 390 27.2 "disk" center size=6.6
arrow 373.2 55.6 390 39.6 navy
poly 417 20.6 457 20.6 457 38.6 417 38.6 thin fill=cream
text 437 27.2 "disk" center size=6.6
arrow 387.3 55.6 437 39.6 navy
text 366 7 "each object has several copies" center size=6.8
:::

- **OpenStack Compute (Nova):** it creates and manages large groups of virtual private servers. The architecture is **shared-nothing and message-based**: the controllers talk through message queues, so nobody is blocked. The **API server** receives the requests, and the **compute, network, volume and scheduler** controllers do the work.
- **OpenStack Storage (Swift):** redundant and scalable **object storage** with clusters of commodity servers. A **proxy server** looks up the location of accounts, containers or objects in the **ring** (a map from the names to the physical places) and routes the requests. An object is stored as a binary file with metadata. When a disk or a server fails, the content is replicated from other active nodes.

## 5.5.3 Manjrasoft Aneka cloud and appliances

**Aneka** is a cloud application platform developed by **Manjrasoft** in Melbourne, Australia. It is designed to support the rapid development and deployment of parallel and distributed applications on private or public clouds. It gives a rich set of **APIs on .NET** for using the distributed resources transparently. It works as a **workload distribution and management platform** to speed up applications in both Linux and Windows .NET environments.

**Three types of capabilities:**

1. **Build:** it includes a new **SDK** with APIs and tools to develop applications fast. Different runtime environments can be built, such as enterprise or private clouds, and EC2.
2. **Accelerate:** it supports the **rapid development and deployment** of applications in multiple runtime environments. It uses the physical machines as much as possible; if the SLA cannot be met, it takes extra capacity from a public cloud such as EC2.
3. **Manage:** management tools with a GUI and APIs to set up, monitor, manage and maintain the remote and global Aneka clouds. It has **accounting** and priorities based on SLA/QoS, which allows **dynamic provisioning**.

:::fig Architecture of the Aneka cloud platform
type: draw
size: 460 147
poly 65 123 395 123 395 141 65 141 thin fill=blue
text 230 129.4 "Applications, SDK and management tools" center size=7.2
poly 67 99 173 99 173 117 67 117 thin fill=lav
text 120 105.5 "Task model" center size=7
poly 177 99 283 99 283 117 177 117 thin fill=lav
text 230 105.5 "Thread model" center size=7
poly 287 99 393 99 393 117 287 117 thin fill=lav
text 340 105.5 "MapReduce model" center size=7
poly 65 75 395 75 395 93 65 93 thin fill=green
text 230 81.5 "Execution services: scheduling, execution" center size=7
poly 65 54 395 54 395 72 65 72 thin fill=cream
text 230 60.5 "Foundation services: accounting, reservation, storage" center size=7
poly 65 33 395 33 395 51 65 51 thin fill=pink
text 230 39.5 "Fabric services: failure management, provisioning" center size=7
pline 56.0 96 404.0 96 404.0 30 56.0 30 56.0 96 dash
text 412 59.4 "Aneka" left size=7
text 412 50.4 "container" left size=7
poly 65 7 395 7 395 25 65 25 thin fill=grey
text 230 13.5 ".NET or Mono on PCs, servers, private and public clouds" center size=7
:::

**Three programming models in Aneka:**

| Model | Use |
|---|---|
| **Thread programming model** | The best solution to use the computing capabilities of multicore nodes in a cloud of computers |
| **Task programming model** | For prototyping and for independent bag-of-tasks applications |
| **MapReduce programming model** | For processing large data sets |

**Architecture.** Aneka runs as **containers** on the nodes. Their services are in three groups: **fabric services** (HA and failure management of the infrastructure), **foundation services** (storage, licensing, accounting, resource reservation) and **execution services** (scheduling and execution of the applications for each programming model).

**Virtual appliances in Aneka.** A virtual appliance has the application with its OS and libraries in one image. With a virtual network that joins them, the appliances of many sites can work as one cluster, so a user can build a private virtual cluster in a few minutes.

:::note Common mistakes in this module
- Saying that the Combiner is the same as the Reducer. The combiner works only on the local output of one map worker and is optional.
- Sending the data to the program. In MapReduce the program is sent to the node that holds the data block.
- Mixing up NameNode and JobTracker. The NameNode manages the files of HDFS; the JobTracker manages the jobs.
- Saying that in GFS the data flows through the master. Only the metadata does.
- Writing that S3 is a disk of an instance. S3 stores objects; EBS is the block storage.
- Calling a tablet a column of BigTable. A tablet is a range of rows.
- Writing that Dryad has only two stages. It supports any directed acyclic graph.
- Mixing up web roles and worker roles. The web role answers the users; the worker role takes the work from the queue.
:::

# 5.6 Practice (with answers)

:::panel
1. Which function groups all the values with the same key? **Answer:** The sort and group (shuffle) step of the framework before Reduce
2. A file of 500 MB is stored with 128 MB blocks and replication 3. How many blocks and how much space? **Answer:** 4 blocks, 1,500 MB
3. To which reduce task does a key with hash 101 go when R = 8? **Answer:** 101 mod 8 = 5
4. What is the key for counting words of the same length? **Answer:** The length of the word
5. Which node stores the metadata in HDFS? **Answer:** The NameNode
6. Name the four data types of Pig Latin. **Answer:** Atom, tuple, bag, map
7. What identifies a value in BigTable? **Answer:** Row, column and timestamp
8. How many servers does a Chubby cell usually have? **Answer:** Five
9. Which AMI can be launched by anyone who pays by the hour? **Answer:** Paid AMI
10. Name the two main parts of the first OpenStack. **Answer:** Compute (Nova) and Storage (Swift)
:::

# Quick Revision

:::panel
- Platform features: blobs, DPFS, tables, queues, roles, MapReduce, scalable synchronization.
- Issues of parallel programs: partitioning, mapping, synchronization, communication, scheduling.
- Map: (k1, v1) to list (k2, v2). Reduce: (k2, list v2) to list (v2).
- Eleven steps: partition data, partition computation, master, read, map, combine, partition, synchronize, communicate, sort, reduce.
- Region of a key = Hash(key) mod R.
- Twister: long-running tasks, static data in memory, small variable data.
- HDFS: NameNode + DataNodes, 64 MB blocks, 3 replicas, heartbeat and block report.
- Hadoop job: submit, assign, execute, check. JobTracker + TaskTrackers.
- Dryad: DAG of vertices and channels. Sawzall (Google), Pig Latin (Yahoo!), DryadLINQ (Microsoft).
- GFS: one master, chunk servers, 64 MB chunks, lease and primary. BigTable: (row, column, time). Chubby: five servers, Paxos.
- EC2: AMI, key pair, security group, launch. S3: bucket, key, object; PUT, GET, DELETE. EBS: volumes. SimpleDB: domains, items.
- Azure: web role, worker role, blobs, tables, queues.
- Emerging: Eucalyptus (Walrus), Nimbus (Cumulus), OpenNebula, Sector/Sphere, OpenStack (Nova, Swift), Aneka.
:::

# 5.7 Important Exam Questions

:::panel
1. Explain the cloud capabilities and platform features.
2. Explain the traditional features common to grids and clouds, and the data features of clouds.
3. Explain the issues of running a parallel program. What is the motivation for programming paradigms?
4. Explain MapReduce with the logical data flow and a word count example.
5. Explain the actual data and control flow of MapReduce with a neat diagram.
6. Explain Twister and iterative MapReduce.
7. Explain the HDFS architecture, its features and the read and write operations.
8. Explain the steps of running a MapReduce job in Hadoop with a neat diagram.
9. Explain Dryad and DryadLINQ.
10. Explain Sawzall and Pig Latin. Compare Sawzall, Pig Latin and DryadLINQ.
11. Explain the programming environment of Google App Engine with a neat diagram.
12. Explain the Google File System and the steps of a data mutation.
13. Explain the BigTable data model and the tablet location hierarchy. Write a note on Chubby.
14. Explain the execution environment of Amazon EC2, S3, EBS and SimpleDB.
15. Explain the features of the Microsoft Azure programming environment.
16. Explain Eucalyptus, Nimbus, OpenNebula, Sector/Sphere and OpenStack.
17. Explain the architecture and the programming models of Aneka.
:::
