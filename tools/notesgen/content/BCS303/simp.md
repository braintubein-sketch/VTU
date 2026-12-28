---
code: BCS303
subject: Operating Systems
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with derivations, diagrams and solved problems. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so revise the complete notes too.
---

# Module 1: Introduction to Operating Systems and System Structures

## Operating System, User View and System View :: What is an operating system? Explain the components of a computer system, the user view and the system view. [10 marks]

@1 sec 1.1

**User view**

@1 sec 1.1.1

**System view**

@1 sec 1.1.2

**Defining operating systems**

@1 sec 1.1.3

## Multiprocessor and Clustered Systems :: Explain single-processor systems, multiprocessor systems and clustered systems with neat diagrams. [10 marks]

@1 sec 1.3

**Single-processor systems**

@1 sec 1.3.1

**Multiprocessor systems**

@1 sec 1.3.2

**Clustered systems**

@1 sec 1.3.3

## Multiprogramming and Time Sharing :: Explain multiprogramming and time sharing. What are the differences? [10 marks]

@1 sec 1.4

**Multiprogramming**

@1 sec 1.4.1

**Time sharing (multitasking)**

@1 sec 1.4.2

## Dual-Mode Operation and Timer :: Explain dual-mode operation with a neat diagram. What is the use of the timer? [10 marks]

@1 sec 1.5

**Dual-mode operation**

@1 sec 1.5.1

**Timer**

@1 sec 1.5.2

## Operating-System Services :: Explain the services of an operating system for the user and for the efficient operation of the system. [10 marks]

@1 sec 1.9

**User and operating-system interface**

@1 sec 1.9.1

## System Calls and their Types :: What are system calls? Explain the handling of a system call, the passing of parameters and the types of system calls. [10 marks]

@1 sec 1.10

**Application programming interface (API)**

@1 sec 1.10.1

**Passing parameters**

@1 sec 1.10.2

**Types of System Calls**

@1 sec 1.11

## Operating-System Structure and Virtual Machines :: Explain the layered approach, microkernels and modules. Explain virtual machines with a neat diagram. [10 marks]

@1 sec 1.14.2

**Microkernels**

@1 sec 1.14.3

**Modules**

@1 sec 1.14.4

**Virtual Machines**

@1 sec 1.15

@drop :::fig The Java virtual machine

# Module 2: Process Management and CPU Scheduling

## Process, Process States and PCB :: What is a process? Explain the process states with a neat diagram and the process control block. [10 marks]

@2 sec 2.1

**Process states**

@2 sec 2.1.1

**Process control block (PCB)**

@2 sec 2.1.2

## Schedulers and Context Switch :: Explain the scheduling queues, the types of schedulers and the context switch. [10 marks]

@2 sec 2.2

**Scheduling queues**

@2 sec 2.2.1

**Schedulers**

@2 sec 2.2.2

**Context switch**

@2 sec 2.2.3

## Process Creation and Termination :: Explain the creation and termination of processes with the system calls fork(), exec(), wait() and exit(). Write a C program. [10 marks]

@2 sec 2.3

**Process creation**

@2 sec 2.3.1

**Process termination**

@2 sec 2.3.2

## Interprocess Communication :: What is interprocess communication? Explain the shared-memory and message-passing systems. [10 marks]

@2 sec 2.4

**Shared-memory systems**

@2 sec 2.4.1

**Message-passing systems**

@2 sec 2.4.2

## Multithreading Models and Threading Issues :: What are threads? Give the benefits. Explain the multithreading models and the threading issues. [10 marks]

@2 sec 2.5

**Multithreading Models**

@2 sec 2.6

**Threading Issues**

@2 sec 2.8

## Scheduling Algorithms: FCFS, SJF, SRTF :: Explain the scheduling criteria. Explain FCFS, SJF and SRTF scheduling with Gantt charts. [10 marks]

@2 sec 2.10

**First-come, first-served (FCFS)**

@2 sec 2.11.1

**Shortest-job-first (SJF)**

@2 sec 2.11.2

## Priority and Round-Robin Scheduling with a Full Problem :: Explain priority, round-robin and multilevel feedback queue scheduling. Find the average waiting time and turnaround time of a set of processes for all algorithms. [10 marks]

@2 sec 2.11.3

**Round-robin (RR)**

@2 sec 2.11.4

**Multilevel feedback queue scheduling**

@2 sec 2.11.6

**All algorithms on one set of processes**

@2 sec 2.11.7

# Module 3: Process Synchronization and Deadlocks

## Critical-Section Problem and Peterson's Solution :: What is a race condition? Explain the critical-section problem and its requirements. Explain Peterson's solution. [10 marks]

@3 sec 3.1

**The Critical-Section Problem**

@3 sec 3.2

**Peterson's Solution**

@3 sec 3.3

## Synchronization Hardware :: Explain mutual exclusion with TestAndSet() and Swap(). [10 marks]

@3 sec 3.4

## Semaphores :: What are semaphores? Explain their usage and the implementation without busy waiting. [10 marks]

@3 sec 3.5

**Usage**

@3 sec 3.5.1

**Implementation without busy waiting**

@3 sec 3.5.2

**Deadlocks, starvation and priority inversion**

@3 sec 3.5.3

## Bounded-Buffer and Readers-Writers Problems :: Explain the bounded-buffer problem and the readers-writers problem with semaphores. [10 marks]

@3 sec 3.6.1

**The readers-writers problem**

@3 sec 3.6.2

@nocode C program with POSIX

## Dining-Philosophers Problem :: Explain the dining-philosophers problem and its solution. How can a deadlock be avoided? [10 marks]

@3 sec 3.6.3

## Deadlock: Conditions, Graph and Prevention :: What is a deadlock? State the necessary conditions. Explain the resource-allocation graph and deadlock prevention. [10 marks]

@3 sec 3.7

**Deadlock Characterization**

@3 sec 3.8

**Necessary conditions**

@3 sec 3.8.1

**Resource-allocation graph**

@3 sec 3.8.2

**Deadlock Prevention**

@3 sec 3.10

## Banker's Algorithm, Detection and Recovery :: Explain the banker's algorithm with a problem. Explain deadlock detection and the recovery from deadlock. [10 marks]

@3 sec 3.11.1

**Banker's algorithm**

@3 sec 3.11.3

**Several instances of a resource type**

@3 sec 3.12.2

**Recovery from Deadlock**

@3 sec 3.13

@nocode C program: safety

# Module 4: Memory Management and Virtual Memory

## Address Binding, Logical and Physical Address :: Explain base and limit registers, address binding and the logical and physical address space. [10 marks]

@4 sec 4.1.1

**Address binding**

@4 sec 4.1.2

**Logical and physical address space**

@4 sec 4.1.3

## Contiguous Memory Allocation and Fragmentation :: Explain contiguous memory allocation. Solve a problem with first fit, best fit and worst fit. What is fragmentation? [10 marks]

@4 sec 4.3

**Memory mapping and protection**

@4 sec 4.3.1

**Memory allocation**

@4 sec 4.3.2

**Fragmentation**

@4 sec 4.3.3

## Paging and TLB :: Explain paging with a neat diagram. Explain the paging hardware with a TLB and find the effective access time. [10 marks]

@4 sec 4.4

**Basic method**

@4 sec 4.4.1

**Hardware support and the TLB**

@4 sec 4.4.2

## Structure of the Page Table and Segmentation :: Explain hierarchical paging, hashed page tables and inverted page tables. Explain segmentation with a neat diagram. [10 marks]

@4 sec 4.5

**Segmentation**

@4 sec 4.6

## Demand Paging and Copy-on-Write :: What is virtual memory? Explain demand paging and the steps in handling a page fault. Explain copy-on-write. [10 marks]

@4 sec 4.8

**Copy-on-Write**

@4 sec 4.9

## Page Replacement: FIFO, Optimal and LRU :: Explain page replacement. Find the number of page faults with FIFO, optimal and LRU replacement. [10 marks]

@4 sec 4.10

**FIFO page replacement**

@4 sec 4.10.1

**Optimal page replacement (OPT or MIN)**

@4 sec 4.10.2

**LRU page replacement**

@4 sec 4.10.3

## Allocation of Frames and Thrashing :: Explain the allocation of frames. What is thrashing? Explain the working-set model and the page-fault frequency. [10 marks]

@4 sec 4.11

**Thrashing**

@4 sec 4.12

@drop **Nonuniform memory

@drop **Minimum number of frames

# Module 5: File System, Secondary Storage and Protection

## File Attributes, Operations and Access Methods :: What is a file? Explain the attributes, the operations and the access methods. [10 marks]

@5 sec 5.1

**File attributes**

@5 sec 5.1.1

**File operations**

@5 sec 5.1.2

**Access Methods**

@5 sec 5.2

## Directory Structures :: Explain the single-level, two-level, tree-structured, acyclic-graph and general graph directories. [10 marks]

@5 sec 5.3

**Single-level directory**

@5 sec 5.3.1

**Two-level directory**

@5 sec 5.3.2

**Tree-structured directories**

@5 sec 5.3.3

**Acyclic-graph directories**

@5 sec 5.3.4

**General graph directory**

@5 sec 5.3.5

## Mounting and File-System Implementation :: Explain file-system mounting. Explain the layered file system and the structures used to implement a file system. [10 marks]

@5 sec 5.4

**File-System Structure**

@5 sec 5.6

**File-System Implementation**

@5 sec 5.7

## Allocation Methods :: Explain contiguous, linked and indexed allocation of disk space with neat diagrams. [10 marks]

@5 sec 5.9

**Contiguous allocation**

@5 sec 5.9.1

**Linked allocation**

@5 sec 5.9.2

**Indexed allocation**

@5 sec 5.9.3

## Free-Space Management and Disk Structure :: Explain free-space management. Explain the structure of a magnetic disk and find the average access time. [10 marks]

@5 sec 5.10

**Magnetic disks**

@5 sec 5.11.1

**Disk structure**

@5 sec 5.11.2

**Disk attachment**

@5 sec 5.11.3

## Disk Scheduling Algorithms :: Explain FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK disk scheduling and find the head movement for a queue of requests. [10 marks]

@5 sec 5.12

@nocode C program: SCAN

## Protection: Domains and Access Matrix :: Explain the goals and principles of protection, the domain of protection and the access matrix. [10 marks]

@5 sec 5.14

**Domain of Protection**

@5 sec 5.15

**Access Matrix**

@5 sec 5.16
