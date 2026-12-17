---
code: BCS701
subject: Internet of Things
scheme: VTU 2022 Scheme
module: 5
title: Data Analytics for IoT
syllabus: Data Analytics for IoT: Introduction, Apache Hadoop, Using Hadoop MapReduce for batch data analytics, Apache Oozie, Apache Spark, Apache Storm, Using Apache Storm for real-time data analysis. (Textbook: Arshdeep Bahga and Vijay Madisetti, Internet of Things: A Hands-On Approach: Ch. 10)
---

# 5.1 Introduction

IoT systems produce data continuously, from a very large number of devices. This data has the characteristics of **big data**:

- **Volume:** IoT systems can have thousands or millions of devices, each producing readings every few seconds, so the volume of data is very large (terabytes to petabytes).
- **Velocity:** data is generated at a high rate and often has to be analysed in **real time** (for example, detecting a fire or a machine fault the moment it happens).
- **Variety:** data comes in many forms: structured sensor readings, semi-structured logs and JSON messages, and unstructured images, audio and video.

Most IoT data is **time-series data**: each reading has a timestamp, a source (device) and one or more values. Traditional single-server databases and tools cannot store and analyse such data fast enough, so IoT systems use **distributed frameworks** that split the data and the work across a cluster of machines.

IoT data analysis falls into two broad types:

| Type | What it does | Example in IoT | Frameworks |
|---|---|---|---|
| Batch analysis | Processes large amounts of stored (historical) data in batches | Hourly or daily averages of all sensor readings; training a model on a year of data | Hadoop MapReduce, Spark, Hive, Pig |
| Real-time (stream) analysis | Processes data as it arrives, with very low delay | Detecting a forest fire or intrusion from live readings; live dashboards | Apache Storm, Spark Streaming |
| Interactive queries | Ad-hoc queries over stored data | "Which nodes reported temperature above 50 C last week?" | Spark SQL, Hive |

The textbook uses the example of a **forest fire detection system** throughout the chapter: sensor nodes in a forest send temperature, humidity, light and CO2 readings; batch analysis computes statistics and trains a model on historical data, and real-time analysis uses the model to detect fires as data streams in.

:::fig Data analytics pipeline for IoT
type: flow
IoT devices | sensor readings with timestamps | blue
Ingestion | REST, MQTT, message queues | cream
Storage | HDFS, NoSQL, cloud storage | green
Analysis | batch (Hadoop, Spark); real time (Storm) | pink
Results | dashboards, alerts, actions | lav
:::

# 5.2 Apache Hadoop

**Apache Hadoop** is an **open-source framework for distributed batch processing of big data**. Hadoop stores data across a cluster of commodity machines and moves the processing to where the data is stored (data locality), which makes it scalable, fault-tolerant and low-cost. The Hadoop ecosystem consists of a number of projects:

:::fig Hadoop ecosystem
type: layers
labelw: 115
Data access and analysis | Hive (SQL-like queries); Pig (data-flow scripts); Mahout (machine learning) | pink
Workflow and coordination | Oozie (workflow scheduler); ZooKeeper (coordination service) | lav
Processing | MapReduce (batch processing); YARN (resource management) | cream
Storage | HDFS (distributed file system); HBase (column-oriented NoSQL) | green
Data movement | Flume (log/stream collection); Sqoop (RDBMS import/export); Chukwa (monitoring); Avro (serialisation) | blue
:::

| Component | Role |
|---|---|
| HDFS | Hadoop Distributed File System: stores very large files across the cluster as replicated blocks |
| MapReduce | Parallel data-processing programming model and engine for batch jobs |
| YARN | Framework for job scheduling and cluster resource management (Hadoop 2) |
| HBase | Scalable, non-relational, column-oriented database on HDFS for random real-time read/write |
| ZooKeeper | High-performance coordination service for distributed applications |
| Pig | High-level data-flow language (Pig Latin) and execution framework |
| Hive | Data warehouse with an SQL-like language (HiveQL) for summarisation and ad-hoc queries |
| Mahout | Scalable machine-learning and data-mining library |
| Chukwa | Data collection system for monitoring large distributed systems |
| Cassandra | Scalable multi-master NoSQL database with no single point of failure |
| Avro | Data serialisation system |
| Oozie | Workflow scheduler for managing Hadoop jobs |
| Flume | Distributed, reliable service for collecting and moving large amounts of log data |
| Sqoop | Tool for transferring bulk data between Hadoop and relational databases |

## 5.2.1 MapReduce programming model

**MapReduce** is a parallel data-processing model for processing and analysing large-scale data. The model has two phases, **Map** and **Reduce**. MapReduce programs are written in a functional programming style to create Map and Reduce functions. The input data to the map and reduce phases is in the form of **key-value pairs**.

- **Map phase:** the input data is split into chunks, and the **map function** is applied to each chunk in parallel on the nodes where the data is stored. Each map call takes a key-value pair and produces a list of intermediate key-value pairs.
- **Shuffle and sort:** the framework collects all intermediate pairs, sorts them and **groups all values that have the same key**, sending each group to one reducer.
- **Reduce phase:** the **reduce function** is applied to each key and its list of values to produce the final output (for example a sum, count, average, maximum).

:::fig MapReduce data flow
type: flow
Input data | files in HDFS | blue
Split | data divided into chunks | cream
Map | (key, value) pairs per chunk | green
Shuffle and sort | group values by key | lav
Reduce | combine values per key | pink
Output | results written to HDFS | grey
:::

**Example:** to find the **maximum temperature reported by each sensor**, the map function reads each line "sensor_id, timestamp, temperature" and emits (sensor_id, temperature); after shuffle and sort, each reducer receives (sensor_id, [t1, t2, t3, ...]) and emits (sensor_id, max).

## 5.2.2 Hadoop MapReduce job execution

A Hadoop cluster (Hadoop 1.x) has the following components:

- **NameNode:** keeps the **directory tree of all files in HDFS** and tracks where the file data (blocks) is kept across the cluster. It does not store the data itself. Client applications talk to the NameNode to locate a file or to add, copy, move or delete a file.
- **Secondary NameNode:** creates **checkpoints of the namespace** by periodically merging the edit log with the file-system image. It is not a backup or failover node.
- **JobTracker:** the service that **distributes MapReduce tasks** to specific nodes in the cluster, preferably those that have the data (or are in the same rack).
- **TaskTracker:** a node in the cluster that **accepts Map, Reduce and Shuffle tasks** from the JobTracker. Each TaskTracker has a fixed number of slots for tasks and sends **heartbeat** messages to the JobTracker to show it is alive and to report free slots.
- **DataNode:** stores the data in HDFS. A file is split into blocks, and each block is replicated (default 3 copies) on different DataNodes. DataNodes talk to each other to replicate data.

:::fig Hadoop 1.x cluster: master and slave nodes
type: hub
lefttitle: Client
righttitle: Slave nodes
left: Client application, Job submission
center: JobTracker | schedules map and reduce tasks | cream
center: NameNode | file-system metadata; block locations | green
center: Secondary NameNode | checkpoints of namespace | grey
right: TaskTracker + DataNode 1, TaskTracker + DataNode 2, TaskTracker + DataNode 3
:::

The **MapReduce job execution workflow** is:

:::fig MapReduce job execution workflow
type: steps
cols: 4
Submit job | client submits the job to the JobTracker | blue
Locate data | JobTracker asks the NameNode for data locations | cream
Pick TaskTrackers | nodes with free slots, at or near the data | green
Assign tasks | work sent to chosen TaskTrackers | pink
Run tasks | TaskTrackers spawn processes; send heartbeats | lav
Handle failures | failed or silent tasks rescheduled elsewhere | grey
Update status | JobTracker records progress and completion | cream
Get results | client polls status; output in HDFS | blue
:::

1. The client application submits a job to the JobTracker.
2. The JobTracker requests the NameNode to determine the location of the data.
3. The JobTracker locates TaskTracker nodes with available slots at or near the data (data locality).
4. The JobTracker submits the work to the chosen TaskTracker nodes.
5. The TaskTracker nodes run the tasks (each task in a separate JVM process) and are monitored through heartbeat signals.
6. If a task fails or a TaskTracker stops sending heartbeats, the JobTracker reschedules the work on another TaskTracker (and can blacklist unreliable nodes).
7. When the work is completed, the JobTracker updates its status.
8. The client application can poll the JobTracker for information about the job; the output is stored in HDFS.

## 5.2.3 MapReduce 2.0 (YARN)

In Hadoop 2.0, the JobTracker's two jobs, **resource management** and **job scheduling/monitoring**, were split into separate components by **YARN (Yet Another Resource Negotiator)**. This lets the cluster run other frameworks (such as Spark) besides MapReduce, and improves scalability.

- **ResourceManager (RM):** the master that manages the cluster's resources. It has a **Scheduler** (allocates resources to running applications subject to capacity and queue limits) and an **ApplicationsManager** (accepts job submissions and starts the ApplicationMaster for each application).
- **ApplicationMaster (AM):** one per application. It **negotiates resources** from the ResourceManager and works with the NodeManagers to **execute and monitor the tasks** of that application.
- **NodeManager (NM):** one per machine. It launches **containers** (bundles of CPU, memory) on the node, monitors their resource usage and reports to the ResourceManager.

| Hadoop 1 (MapReduce 1) | Hadoop 2 (YARN) |
|---|---|
| JobTracker does both resource management and job scheduling | Split into ResourceManager (resources) and per-application ApplicationMaster (scheduling, monitoring) |
| TaskTracker with fixed map and reduce slots | NodeManager with flexible containers |
| Only MapReduce jobs | MapReduce, Spark, Tez and other frameworks share one cluster |
| JobTracker is a scalability bottleneck (about 4,000 nodes) | Scales to much larger clusters |

# 5.3 Using Hadoop MapReduce for Batch Data Analysis

Hadoop MapReduce can be used to compute **statistics over large amounts of stored IoT data**. Using **Hadoop Streaming**, the mapper and reducer can be written in Python: they read lines from standard input and write tab-separated key-value pairs to standard output.

**Example:** the forest fire detection system stores readings in HDFS as lines of the form `timestamp,temperature,humidity,light,co2`. The job below computes the **average, minimum and maximum temperature per hour**.

```
# mapper.py: emit (hour, temperature) for every reading
import sys
for line in sys.stdin:
    parts = line.strip().split(",")
    if len(parts) < 5:
        continue                              # skip bad lines
    timestamp, temp = parts[0], parts[1]      # 2026-12-16 10:15:02, 31.2
    hour = timestamp[:13]                     # 2026-12-16 10
    print("%s\t%s" % (hour, temp))
```

```
# reducer.py: input arrives sorted by key (hour)
import sys
current, values = None, []
def emit(key, vals):
    print("%s\t%.2f\t%.2f\t%.2f" % (key, sum(vals) / len(vals), min(vals), max(vals)))
for line in sys.stdin:
    key, value = line.strip().split("\t")
    if current and key != current:
        emit(current, values); values = []
    current = key
    values.append(float(value))
if current:
    emit(current, values)
```

```
$ hadoop jar hadoop-streaming.jar \
    -input /data/forest/readings  -output /data/forest/hourly-stats \
    -mapper mapper.py  -reducer reducer.py \
    -file mapper.py  -file reducer.py
```

The same approach is used for other batch analyses: daily totals of energy use per meter, counting alarm events per node, or preparing a training data set for a machine-learning model.

# 5.4 Apache Oozie

Many batch analysis tasks need several jobs to run in a specific order (for example: import data, clean it, compute statistics, then export the results). **Apache Oozie** is a **workflow scheduler system** that allows managing Hadoop jobs. With Oozie, you can create **workflows**, which are a collection of actions (such as MapReduce jobs) arranged as **Directed Acyclic Graphs (DAGs)**. **Control dependencies** exist between the actions in a workflow: an action is executed only when the preceding action is completed. An Oozie workflow specifies a sequence of actions that need to be executed using an XML-based **Process Definition Language (hPDL)**.

Oozie supports various types of actions such as **Hadoop MapReduce, Hadoop file system, Pig, Java, e-mail, shell, Hive, Sqoop and SSH**. Besides actions, a workflow has **control-flow nodes**:

| Node | Type | Purpose |
|---|---|---|
| start | Control | Entry point of the workflow (points to the first action) |
| end | Control | Successful end of the workflow |
| kill | Control | Stops the workflow with an error message |
| decision | Control | Chooses the next path based on a condition (like a switch-case) |
| fork | Control | Splits the path so that several actions run in parallel |
| join | Control | Waits until all the parallel paths from a fork have finished |
| action | Action | Runs a job: MapReduce, Pig, Hive, shell, Java, e-mail, file-system operation |

:::fig Example Oozie workflow (forest fire data)
type: flow
start | workflow begins | grey
MapReduce action | compute hourly statistics | blue
decision | did the job succeed? | cream
E-mail action | send the report | green
end / kill | finish, or stop with an error | pink
:::

Oozie also has **coordinator jobs**, which start workflows **periodically** (for example every hour) or when the input data becomes available. A short workflow definition:

```
<workflow-app name="forest-stats" xmlns="uri:oozie:workflow:0.5">
  <start to="hourly-stats"/>
  <action name="hourly-stats">
    <map-reduce>
      <job-tracker>${jobTracker}</job-tracker>
      <name-node>${nameNode}</name-node>
      <configuration>
        <property><name>mapred.input.dir</name><value>/data/forest/readings</value></property>
        <property><name>mapred.output.dir</name><value>/data/forest/hourly-stats</value></property>
      </configuration>
    </map-reduce>
    <ok to="end"/>
    <error to="fail"/>
  </action>
  <kill name="fail"><message>Job failed: ${wf:errorMessage(wf:lastErrorNode())}</message></kill>
  <end name="end"/>
</workflow-app>
```

# 5.5 Apache Spark

**Apache Spark** is an open-source **cluster computing framework for data analytics**. Spark includes various high-level tools for data analysis, such as **Spark Streaming** for streaming jobs, **Spark SQL** for analysis of structured data, **MLlib** (machine-learning library) and **GraphX** for graph processing. Spark supports **in-memory cluster computing**: it keeps intermediate data in memory instead of writing it to disk after every step, which makes it much faster than Hadoop MapReduce for **iterative** jobs (such as machine-learning algorithms) and **interactive** queries.

:::fig Spark stack
type: layers
labelw: 110
Libraries | Spark SQL (structured data); Spark Streaming (micro-batches); MLlib (machine learning); GraphX (graphs) | pink
Spark Core | RDDs; task scheduling; memory management; fault recovery | cream
Cluster manager | Standalone; Hadoop YARN; Apache Mesos | green
Storage | HDFS; HBase; Cassandra; local files; cloud storage | blue
:::

## 5.5.1 Resilient Distributed Datasets (RDDs)

Spark's key abstraction is the **Resilient Distributed Dataset (RDD)**: a **read-only, partitioned collection of records** that can be operated on in parallel. RDDs can be created from data in stable storage (HDFS files) or from other RDDs. RDDs are **fault-tolerant**: Spark remembers the **lineage** (the sequence of transformations used to build an RDD), so a lost partition can be recomputed. Two kinds of operations are supported:

| Operation type | Behaviour | Examples |
|---|---|---|
| Transformations | Create a new RDD from an existing one; **lazy** (not run until an action needs the result) | map, filter, flatMap, reduceByKey, groupByKey, join, union, distinct |
| Actions | Return a value to the driver program or write output; **trigger** the computation | count, collect, reduce, first, take, saveAsTextFile |

## 5.5.2 Spark architecture

A Spark application runs as a set of processes on a cluster. The **driver program** (which creates the **SparkContext**) connects to a **cluster manager** (Spark's standalone manager, YARN or Mesos), which allocates resources. Spark then acquires **executors** on the **worker nodes**, which are processes that run computations and store data for the application. The driver sends the application code and **tasks** to the executors.

:::fig Spark application architecture
type: hub
lefttitle: Driver
righttitle: Worker nodes
left: Driver program, SparkContext
center: Cluster manager | standalone / YARN / Mesos; allocates resources | cream
right: Executor 1 (tasks + cache), Executor 2 (tasks + cache), Executor 3 (tasks + cache)
:::

A PySpark program that computes the **average temperature per sensor** from readings stored in HDFS (lines: `sensor_id,timestamp,temperature`):

```
from pyspark import SparkContext
sc = SparkContext(appName="AvgTemperature")

lines = sc.textFile("hdfs:///data/forest/readings")             # RDD of lines
pairs = lines.map(lambda l: l.split(",")) \
             .filter(lambda p: len(p) == 3) \
             .map(lambda p: (p[0], (float(p[2]), 1)))           # (sensor, (temp, 1))
sums = pairs.reduceByKey(lambda a, b: (a[0] + b[0], a[1] + b[1]))
avg = sums.mapValues(lambda s: s[0] / s[1])                      # transformations so far
for sensor, t in avg.collect():                                  # action: runs the job
    print(sensor, round(t, 2))
```

**Spark Streaming** processes live data as a series of small batches (**DStreams**, discretised streams): incoming data is grouped into batches every few seconds and each batch is processed with the same operations as an RDD. This gives near-real-time analysis with the same code style as batch jobs.

| Feature | Hadoop MapReduce | Apache Spark |
|---|---|---|
| Processing | Disk-based; writes intermediate results to disk | In-memory; keeps intermediate data in RAM |
| Speed | Slower for iterative and interactive jobs | Up to 100 times faster in memory for many workloads |
| Programming | Map and reduce functions (Java, or others via streaming) | Rich API: map, filter, join, SQL; Scala, Java, Python, R |
| Workloads | Batch only | Batch, streaming, SQL, machine learning, graphs |
| Fault tolerance | Re-runs failed tasks from data on disk | Recomputes lost partitions from RDD lineage |

# 5.6 Apache Storm

**Apache Storm** is a framework for **distributed and fault-tolerant real-time computation**. Storm can be used for real-time processing of streams of data. Where Hadoop processes stored data in batches, Storm processes **unbounded streams** of data **as they arrive**, with very low latency, which makes it suitable for IoT applications that must react immediately.

## 5.6.1 Storm concepts

- **Tuple:** the basic unit of data in Storm: a named list of values (for example `(node_id, temperature, humidity, timestamp)`).
- **Stream:** an **unbounded sequence of tuples**.
- **Spout:** a **source of streams**. A spout reads data from an external source (a message queue, an MQTT broker, a sensor feed) and emits tuples into the topology.
- **Bolt:** a **processing unit**. Bolts consume streams, do processing (filtering, aggregation, joins, running a model, talking to databases) and may emit new streams.
- **Topology:** a **directed acyclic graph (DAG)** of spouts and bolts connected by streams. A topology runs **forever** until it is killed (unlike a MapReduce job, which finishes).

:::fig A Storm topology for IoT data
type: flow
Spout | reads live sensor data (queue, MQTT) | blue
Parse bolt | parses and cleans tuples | cream
Analysis bolt | applies model or rules | green
Alert bolt | raises alerts, stores results | pink
:::

## 5.6.2 Storm cluster architecture

A Storm cluster has a master node and worker nodes, coordinated by ZooKeeper:

- **Nimbus:** the master node. It **distributes the code** around the cluster, **assigns tasks** to machines, and **monitors for failures**.
- **Supervisor:** runs on each worker node. It **listens for work** assigned to its machine and **starts and stops worker processes** as needed, based on what Nimbus has assigned.
- **ZooKeeper:** coordinates between Nimbus and the Supervisors. Nimbus and the Supervisors keep their state in ZooKeeper (they are stateless themselves), so they can be restarted after a failure without losing the topology.
- **Worker process, executors, tasks:** each worker process runs a subset of a topology; it runs **executors** (threads), and each executor runs one or more **tasks** (instances of a spout or bolt).

:::fig Storm cluster
type: hub
lefttitle: Master
righttitle: Worker nodes
left: Nimbus (master), Topology submitted by user
center: ZooKeeper cluster | coordination; cluster state | cream
right: Supervisor 1 + workers, Supervisor 2 + workers, Supervisor 3 + workers
:::

**Stream groupings** decide how the tuples of a stream are divided among the tasks of the next bolt:

| Grouping | How tuples are distributed |
|---|---|
| Shuffle grouping | Randomly, so each task gets about the same number of tuples |
| Fields grouping | By the value of chosen fields: tuples with the same field value (e.g. same node_id) always go to the same task |
| All grouping | Every tuple is sent to all the tasks of the bolt (replicated) |
| Global grouping | The whole stream goes to a single task (the one with the lowest id) |
| Direct grouping | The producer decides which task receives each tuple |
| Local or shuffle grouping | Prefers tasks in the same worker process; otherwise shuffle |

# 5.7 Using Apache Storm for Real-time Data Analysis

**Example: real-time forest fire detection.** The sensor nodes in the forest publish their readings (temperature, humidity, light, CO2) continuously, for example to a cloud data service or a message broker. A machine-learning model (such as a **decision tree**) is first trained with **batch analysis** on historical data (Hadoop or Spark). The Storm topology then applies the trained model to the **live stream**:

1. **Spout:** connects to the data source (the cloud feed, an MQTT broker or a queue) and emits each new reading as a tuple `(node_id, timestamp, temperature, humidity, light, co2)`.
2. **Parse/filter bolt:** validates the tuple, removes faulty readings and converts units.
3. **Prediction bolt:** applies the trained model to each reading (or to a short window of readings per node, using **fields grouping** on node_id) and outputs a prediction: fire or no fire.
4. **Alert/store bolt:** when a fire is predicted, it raises an alert (e-mail, SMS, dashboard) and stores the result in a database for later analysis.

:::fig Real-time forest fire detection with Storm
type: steps
cols: 4
Sensor nodes | publish readings continuously | blue
Spout | reads stream; emits tuples | cream
Parse bolt | validate; clean; convert | green
Prediction bolt | trained model: fire / no fire | pink
:::

A simplified prediction bolt written in Python (using the streamparse library, which runs Python bolts on Storm):

```
from streamparse import Bolt
import pickle

class FirePredictionBolt(Bolt):
    outputs = ["node_id", "timestamp", "fire"]

    def initialize(self, conf, ctx):
        with open("fire_model.pkl", "rb") as f:        # model trained in batch (Spark/Hadoop)
            self.model = pickle.load(f)

    def process(self, tup):
        node_id, ts, temp, hum, light, co2 = tup.values
        fire = self.model.predict([[temp, hum, light, co2]])[0]
        if fire:
            self.logger.info("FIRE predicted at node %s" % node_id)
        self.emit([node_id, ts, bool(fire)])            # to the alert/store bolt
```

| Feature | Batch analysis (Hadoop MapReduce) | Real-time analysis (Apache Storm) |
|---|---|---|
| Data | Stored, finite data sets | Unbounded, continuously arriving streams |
| Latency | Minutes to hours | Milliseconds to seconds |
| Job lifetime | Job finishes when the data is processed | Topology runs forever until killed |
| Unit of work | Map and reduce tasks over HDFS blocks | Spouts and bolts over tuples |
| IoT use | Statistics, reports, model training | Alerts, live dashboards, applying models to live data |

# Quick Revision

:::panel
- IoT data is big data (volume, velocity, variety), mostly time-series; needs distributed frameworks. Analysis types: batch, real-time (stream), interactive.
- Hadoop: open-source distributed batch processing; ecosystem HDFS, MapReduce, YARN, HBase, ZooKeeper, Pig, Hive, Mahout, Chukwa, Cassandra, Avro, Oozie, Flume, Sqoop.
- MapReduce: map → shuffle and sort → reduce over key-value pairs. Hadoop 1: NameNode (metadata), Secondary NameNode (checkpoints), JobTracker (assigns tasks), TaskTracker (runs tasks, heartbeats), DataNode (stores replicated blocks).
- Job execution: submit → JobTracker asks NameNode → picks TaskTrackers near data → assigns → runs and monitors → reschedules failures → updates status → client polls.
- YARN (Hadoop 2): ResourceManager (Scheduler + ApplicationsManager), ApplicationMaster per app, NodeManager per node, containers.
- Batch analysis with Hadoop Streaming: Python mapper/reducer computing hourly statistics of sensor data.
- Oozie: workflow scheduler; DAG of actions in XML (hPDL); control nodes start, end, kill, decision, fork, join; coordinator jobs for periodic runs.
- Spark: in-memory cluster computing; RDDs (read-only, partitioned, lineage-based fault tolerance); lazy transformations vs actions; driver + cluster manager + executors; Spark SQL, Streaming (DStreams), MLlib, GraphX.
- Storm: distributed, fault-tolerant real-time computation; tuples, streams, spouts (sources), bolts (processing), topology (DAG, runs forever); Nimbus, Supervisors, ZooKeeper; groupings shuffle, fields, all, global, direct, local-or-shuffle.
- Real-time forest fire detection: model trained in batch; Storm spout reads live readings; bolts parse, predict, alert.
:::

# 5.8 Important Exam Questions

:::panel
1. Why is data analytics important for IoT? Explain the characteristics of IoT data and the types of analysis.
2. What is Apache Hadoop? Explain the components of the Hadoop ecosystem.
3. Explain the MapReduce programming model with an example.
4. Explain the Hadoop MapReduce job execution workflow with a neat diagram (JobTracker, TaskTracker, NameNode, DataNode).
5. Explain MapReduce 2.0 (YARN) and compare it with Hadoop 1.
6. How is Hadoop MapReduce used for batch analysis of IoT data? Write a mapper and reducer to compute statistics of sensor data.
7. What is Apache Oozie? Explain Oozie workflows, control-flow nodes and action nodes.
8. Explain Apache Spark and its components. What are RDDs? Differentiate between transformations and actions.
9. Compare Hadoop MapReduce and Apache Spark.
10. Explain Apache Storm: spouts, bolts, topology and cluster architecture (Nimbus, Supervisor, ZooKeeper).
11. Explain the stream groupings in Apache Storm.
12. Explain how Apache Storm is used for real-time analysis of IoT data with the forest fire detection example.
:::
