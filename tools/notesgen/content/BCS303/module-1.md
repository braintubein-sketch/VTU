---
code: BCS303
subject: Operating Systems
scheme: VTU 2022 Scheme
module: 1
title: Introduction to Operating Systems and System Structures
syllabus: Introduction to operating systems, System structures: What operating systems do; Computer System organization; Computer System architecture; Operating System structure; Operating System operations; Process management; Memory management; Storage management; Protection and Security; Distributed system; Special-purpose systems; Computing environments. Operating System Services: User - Operating System interface; System calls; Types of system calls; System programs; Operating system design and implementation; Operating System structure; Virtual machines; Operating System debugging, Operating System generation; System boot. (Text book 1: Silberschatz, Galvin, Gagne, Operating System Principles, 8th edition: 1.1 to 1.12, 2.2 to 2.11)
---

# 1.1 What Operating Systems Do

An **operating system (OS)** is a program that **manages the computer hardware**. It gives a basis for application programs and acts as an **intermediary between the user and the hardware**.

A computer system has **four components**: the hardware, the operating system, the application programs and the users.

:::fig The four components of a computer system
type: draw
size: 460 167
circle 90 153 8 thin fill=pink
text 90 134.4 "user 1" center size=7
arrow 90 131 90 120 navy
circle 170 153 8 thin fill=pink
text 170 134.4 "user 2" center size=7
arrow 170 131 170 120 navy
circle 250 153 8 thin fill=pink
text 250 134.4 "user 3" center size=7
arrow 250 131 250 120 navy
circle 370 153 8 thin fill=pink
text 370 134.4 "user n" center size=7
arrow 370 131 370 120 navy
text 312 150.4 "..." center bold size=10
poly 50 83 410 83 410 119 50 119 thin fill=cream
text 95 102.4 "compiler" center size=7
text 175 102.4 "text editor" center size=7
text 255 102.4 "web browser" center size=7
text 360 102.4 "database system" center size=7
text 230 87.4 "system and application programs" center bold size=7.4
arrow 230 82 230 70 navy
arrow 236 70 236 82 navy
poly 50 45 410 45 410 69 50 69 thin fill=blue
text 230 54.1 "operating system" center bold size=8
arrow 230 44 230 32 navy
arrow 236 32 236 44 navy
poly 50 7 410 7 410 31 50 31 thin fill=green
text 230 16.3 "computer hardware (CPU, memory, I/O devices)" center bold size=7.6
:::

- **Hardware:** the CPU, the memory and the I/O devices. They are the basic computing resources.
- **Operating system:** controls and coordinates the use of the hardware among the application programs of the users.
- **Application programs:** word processors, compilers, web browsers. They define how the resources are used to solve the problems of the users.
- **Users:** people, machines or other computers.

The OS is like a **government**: it does no useful work by itself, but it provides an environment in which other programs can do useful work.

## 1.1.1 User view

What a user expects depends on the kind of computer.

| Computer | What the OS is designed for |
|---|---|
| **PC** | Ease of use, some attention to performance, little to resource utilization |
| **Mainframe or minicomputer** with many terminals | Good use of the resources: CPU time, memory and I/O are shared fairly |
| **Workstation** in a network | A balance between individual usability and shared resources |
| **Handheld computer** | Ease of use, and performance per amount of battery life |
| **Embedded computer** (car, washing machine) | Works with little or no user view |

## 1.1.2 System view

- **Resource allocator.** CPU time, memory space, file-storage space and I/O devices are resources. Many requests may conflict. The OS decides how to give the resources to programs and users, so that the system works efficiently and fairly.
- **Control program.** The OS controls the execution of user programs to prevent errors and improper use of the computer. It is specially concerned with the operation and control of the I/O devices.

## 1.1.3 Defining operating systems

There is no completely adequate definition. The common one is: the operating system is **the one program that runs at all times on the computer**, usually called the **kernel**. Along with the kernel there are two other types of programs: **system programs**, which belong to the OS but are not part of the kernel, and **application programs**, which are not connected with the operation of the system.

# 1.2 Computer-System Organization

## 1.2.1 Computer-system operation

A modern computer has one or more CPUs and a number of **device controllers**, connected by a **common bus** that gives access to shared memory. Each controller is in charge of one type of device. The CPU and the controllers can work at the same time and compete for memory cycles. A **memory controller** gives them access in an orderly way.

:::fig A modern computer system
type: draw
size: 460 159.4
line 30 56 430 56 navy thick
text 388 60.4 "system bus" left italic size=6.8
poly 33 80 107 80 107 108 33 108 thin fill=pink
text 70 91.4 "CPU" center bold size=7.2
poly 70 80 77 72.3 73.5 72.3 73.5 65.7 77 65.7 70 58 63 65.7 66.5 65.7 66.5 72.3 63 72.3 thin fill=grey
poly 128 80 202 80 202 108 128 108 thin fill=blue
text 165 95.7 "Disk" center bold size=7.2
text 165 87.1 "controller" center bold size=7.2
poly 165 80 172 72.3 168.5 72.3 168.5 65.7 172 65.7 165 58 158 65.7 161.5 65.7 161.5 72.3 158 72.3 thin fill=grey
poly 228 80 302 80 302 108 228 108 thin fill=blue
text 265 91.4 "USB controller" center bold size=7.2
poly 265 80 272 72.3 268.5 72.3 268.5 65.7 272 65.7 265 58 258 65.7 261.5 65.7 261.5 72.3 258 72.3 thin fill=grey
poly 338 80 412 80 412 108 338 108 thin fill=blue
text 375 95.7 "Graphics" center bold size=7.2
text 375 87.1 "adapter" center bold size=7.2
poly 375 80 382 72.3 378.5 72.3 378.5 65.7 382 65.7 375 58 368 65.7 371.5 65.7 371.5 72.3 368 72.3 thin fill=grey
ellipse 140 138 16 5 thin fill=grey
text 140 147.4 "disk" center size=6.6
line 140 133 165 108 navy
ellipse 190 138 16 5 thin fill=grey
text 190 147.4 "disk" center size=6.6
line 190 133 165 108 navy
poly 217 130 247 130 247 142 217 142 thin fill=grey
text 232 133.8 "mouse" center size=6
line 232 130 265 108 navy
poly 250 130 280 130 280 142 250 142 thin fill=grey
text 265 133.8 "keyboard" center size=6
line 265 130 265 108 navy
poly 285 130 315 130 315 142 285 142 thin fill=grey
text 300 133.8 "printer" center size=6
line 300 130 265 108 navy
poly 355 129 395 129 395 143 355 143 thin fill=grey
text 375 133.7 "monitor" center size=6.4
line 375 129 375 108 navy
poly 230 34 223 41.7 226.5 41.7 226.5 46.3 223 46.3 230 54 237 46.3 233.5 46.3 233.5 41.7 237 41.7 thin fill=grey
poly 185 7 275 7 275 33 185 33 thin fill=cream
text 230 17.3 "Memory" center bold size=7.6
:::

**Starting the computer.** When it is powered up, an initial program runs: the **bootstrap program**. It is stored in **ROM or EEPROM**, known by the general name **firmware**. It initializes the registers, the device controllers and the memory. Then it finds the kernel, loads it into memory and starts it. The first process (such as `init`) begins, and the OS waits for some event to occur.

**Interrupts.** The occurrence of an event is signalled by an **interrupt**.

- **Hardware** can trigger an interrupt at any time by sending a signal to the CPU over the system bus.
- **Software** can trigger an interrupt by a special operation called a **system call** (monitor call).

When the CPU is interrupted, it stops what it is doing and transfers execution to a **fixed location**. This location usually holds the starting address of the **interrupt service routine**. The routine executes, and then the CPU resumes the interrupted computation.

:::fig Interrupt timeline for a process that does output
type: draw
size: 460 144.6
text 112 132 "CPU: user process" right size=7
text 112 122 "executing" right size=7
text 112 94 "I/O interrupt" right size=7
text 112 84 "processing" right size=7
text 112 58 "I/O device: idle" right size=7
text 112 28 "transferring" right size=7
pline 120.0 129.6 225.6 129.6 225.6 91.6 251.2 91.6 251.2 129.6 376.0 129.6 376.0 91.6 401.6 91.6 401.6 129.6 440.0 129.6 navy
pline 120.0 60.6 145.6 60.6 145.6 30.6 225.6 30.6 225.6 60.6 286.4 60.6 286.4 30.6 376.0 30.6 376.0 60.6 440.0 60.6 red
line 145.6 26.6 145.6 138.6 cons
text 145.6 15.6 "I/O" center size=6.4
text 145.6 7 "request" center size=6.4
line 225.6 26.6 225.6 138.6 cons
text 225.6 15.6 "transfer" center size=6.4
text 225.6 7 "done" center size=6.4
line 286.4 26.6 286.4 138.6 cons
text 286.4 15.6 "I/O" center size=6.4
text 286.4 7 "request" center size=6.4
line 376 26.6 376 138.6 cons
text 376 15.6 "transfer" center size=6.4
text 376 7 "done" center size=6.4
:::

Interrupts must be handled quickly. So a **table of pointers** to the interrupt routines is kept in low memory. This array of addresses, the **interrupt vector**, is indexed by a unique device number that is given with the request. The address of the interrupted instruction is saved, usually on the **system stack**.

## 1.2.2 Storage structure

The CPU can load instructions **only from memory**, so any program to run must be stored there. Computers run most of their programs from rewritable **main memory**, also called **random-access memory (RAM)**, built with dynamic RAM. The bootstrap program is kept in ROM.

In a **von Neumann architecture** the instruction-execution cycle first fetches an instruction from memory and stores it in the instruction register. The instruction is decoded and may cause operands to be fetched from memory. After the operation, the result may be stored back in memory.

Ideally the programs and data would stay in main memory permanently. This is not possible for two reasons:

1. Main memory is usually **too small** to store all needed programs and data permanently.
2. Main memory is **volatile**: it loses its contents when the power is turned off.

So most systems provide **secondary storage** as an extension of main memory. It must hold large quantities of data permanently. The most common device is the **magnetic disk**.

:::fig Storage-device hierarchy
type: draw
size: 460 176.9
poly 185 139 275 139 275 155 185 155 thin fill=pink
text 230 144.3 "Registers" center bold size=7.4
poly 169 117 291 117 291 133 169 133 thin fill=blue
text 230 122.3 "Cache" center bold size=7.4
line 230 139 230 133 navy
poly 153 95 307 95 307 111 153 111 thin fill=cream
text 230 100.3 "Main memory" center bold size=7.4
line 230 117 230 111 navy
poly 137 73 323 73 323 89 137 89 thin fill=green
text 230 78.3 "Solid-state disk" center bold size=7.4
line 230 95 230 89 navy
poly 121 51 339 51 339 67 121 67 thin fill=grey
text 230 56.3 "Magnetic disk" center bold size=7.4
line 230 73 230 67 navy
poly 105 29 355 29 355 45 105 45 thin fill=grey
text 230 34.3 "Optical disk" center bold size=7.4
line 230 51 230 45 navy
poly 89 7 371 7 371 23 89 23 thin fill=grey
text 230 12.3 "Magnetic tapes" center bold size=7.4
line 230 29 230 23 navy
arrow 50 149 50 15 navy
text 50 164.9 "larger, slower," center size=6.8
text 50 156.3 "cheaper per bit" center size=6.8
arrow 415 15 415 149 navy
text 415 164.9 "faster, smaller," center size=6.8
text 415 156.3 "costlier per bit" center size=6.8
line 85 92 375 92 cons
text 378 89.4 "" left size=6
text 230 162.4 "volatile: top three levels" center italic size=6.6
:::

The higher levels are expensive but fast. Going down, the **cost per bit decreases** and the **access time increases**. The storage above the solid-state disk is volatile; the levels below are nonvolatile. (Some solid-state disks are designed to be volatile.)

## 1.2.3 I/O structure

A large part of the OS code is for managing I/O, because of its importance for reliability and performance, and because the devices are so different.

- Each **device controller** has some **local buffer storage** and a set of **special-purpose registers**. It moves the data between the device and its buffer.
- The OS has a **device driver** for each controller. The driver understands the controller and presents a uniform interface to the rest of the OS.

**To start an I/O operation:**

1. The driver loads the registers of the controller.
2. The controller examines the registers to find what to do, such as "read a character from the keyboard".
3. The controller transfers the data from the device to its local buffer.
4. It informs the driver by an **interrupt** that it has finished.
5. The driver returns control to the OS, with the data or a pointer to the data for a read, or with status information.

This interrupt-driven I/O is good for small amounts of data, but it has a high overhead for bulk data such as disk I/O. **Direct memory access (DMA)** solves the problem. After setting up the buffers, pointers and counters, the controller transfers **an entire block** directly between its own buffer and the memory, without the CPU. **Only one interrupt is generated per block**, in place of one interrupt per byte.

:::fig Direct memory access: the block moves without the CPU
type: draw
size: 460 111.6
poly 40 65.6 120 65.6 120 105.6 40 105.6 thin fill=pink
text 80 82.7 "CPU" center bold size=8
poly 335 41.6 425 41.6 425 105.6 335 105.6 thin fill=cream
text 380 70.7 "Memory" center bold size=8
poly 180 10.6 280 10.6 280 40.6 180 40.6 thin fill=blue
text 230 27.4 "Device controller" center bold size=7
text 230 18.8 "(local buffer)" center bold size=7
arrow 121 93.6 334 93.6 navy
arrow 334 79.6 121 79.6 navy
text 228 98 "instructions and data" center size=6.8
text 228 69 "ordinary load and store" center italic size=6.6
pline 98 64.6 98 32.6 navy
arrow 98 32.6 179 32.6 navy
pline 179 18.6 62 18.6 red
arrow 62 18.6 62 64.6 red
text 140 37 "I/O request" center size=6.6
text 121 7 "one interrupt per block" center size=6.6
poly 281 25.6 288.2 35.1 288.9 31.2 350.6 42.9 349.9 46.8 360 40.6 352.8 31.1 352.1 35 290.4 23.3 291.1 19.4 thin fill=grey
text 345 15 "DMA: a whole block" left bold size=6.8
:::

# 1.3 Computer-System Architecture

## 1.3.1 Single-processor systems

There is **one main CPU** that executes a general-purpose instruction set, including instructions from user processes. Almost all systems also have special-purpose processors, such as disk, keyboard and graphics controllers. They run a limited instruction set and **do not run user processes**. Their use does not turn a single-processor system into a multiprocessor.

## 1.3.2 Multiprocessor systems

**Multiprocessor systems** (parallel or tightly coupled systems) have two or more processors in close communication. They share the computer bus and sometimes the clock, memory and devices. They have three main advantages:

1. **Increased throughput.** More work is done in less time. The speed-up with N processors is **less than N**, because of the overhead of cooperation and contention for shared resources.
2. **Economy of scale.** They cost less than several single-processor systems, because peripherals, mass storage and power supplies are shared.
3. **Increased reliability.** If one processor fails, the others pick up its share of the work. The system only becomes slower.

Continuing to provide service in proportion to the surviving hardware is **graceful degradation**. Systems that go on even after the failure of any single component are **fault tolerant**.

| Point | Asymmetric multiprocessing | Symmetric multiprocessing (SMP) |
|---|---|---|
| Relation | Master and slaves: each processor has a specific task given by the master | All processors are peers |
| OS code | Run by the master | Run by every processor |
| Load | The master can become a bottleneck | Work is shared evenly, but the OS must be written carefully |
| Example | SunOS 4 | Solaris, Windows, Linux, Mac OS X |

:::fig Symmetric multiprocessing: all processors are peers
type: draw
size: 460 124
poly 52 62 148 62 148 118 52 118 thin fill=pink
text 100 106.4 "CPU 0" center bold size=7.6
poly 62 87.5 138 87.5 138 100.5 62 100.5 thin fill=white
text 100 91.6 "registers" center size=6.6
poly 62 68.5 138 68.5 138 81.5 62 81.5 thin fill=blue
text 100 72.6 "cache" center size=6.6
line 100 62 100 44 navy
poly 182 62 278 62 278 118 182 118 thin fill=pink
text 230 106.4 "CPU 1" center bold size=7.6
poly 192 87.5 268 87.5 268 100.5 192 100.5 thin fill=white
text 230 91.6 "registers" center size=6.6
poly 192 68.5 268 68.5 268 81.5 192 81.5 thin fill=blue
text 230 72.6 "cache" center size=6.6
line 230 62 230 44 navy
poly 312 62 408 62 408 118 312 118 thin fill=pink
text 360 106.4 "CPU 2" center bold size=7.6
poly 322 87.5 398 87.5 398 100.5 322 100.5 thin fill=white
text 360 91.6 "registers" center size=6.6
poly 322 68.5 398 68.5 398 81.5 322 81.5 thin fill=blue
text 360 72.6 "cache" center size=6.6
line 360 62 360 44 navy
line 60 44 400 44 navy thick
line 230 44 230 32 navy
poly 165 7 295 7 295 31 165 31 thin fill=cream
text 230 16.3 "Main memory" center bold size=7.6
:::

Several computing **cores** on one chip make a **multicore** system. This is more efficient than several chips with one core each, because communication on a chip is faster than between chips, and one chip uses less power. **Blade servers** have several processor boards, I/O boards and networking boards in the same chassis. Each blade boots independently and runs its own OS.

## 1.3.3 Clustered systems

A **clustered system** also gathers several CPUs, but it is made of **two or more individual systems (nodes) joined together**. They share storage and are linked by a local-area network or a faster interconnect. Clustering provides **high availability**: service continues even if one or more systems fail.

- **Asymmetric clustering:** one machine is in **hot-standby mode**. It only monitors the active server and takes over if the server fails.
- **Symmetric clustering:** two or more hosts run applications and **monitor each other**. It uses all the hardware, so it is more efficient.

:::fig General structure of a clustered system
type: draw
size: 460 91
poly 48 55 132 55 132 85 48 85 thin fill=blue
text 90 67.3 "Computer" center bold size=7.6
arrow 90 54 167 34 navy
arrow 167 34 90 54 navy
poly 188 55 272 55 272 85 188 85 thin fill=blue
text 230 67.3 "Computer" center bold size=7.6
arrow 230 54 230 34 navy
arrow 230 34 230 54 navy
poly 328 55 412 55 412 85 328 85 thin fill=blue
text 370 67.3 "Computer" center bold size=7.6
arrow 370 54 293 34 navy
arrow 293 34 370 54 navy
arrow 133 70 187 70 navy
arrow 187 70 133 70 navy
arrow 273 70 327 70 navy
arrow 327 70 273 70 navy
text 160 75.4 "interconnect" center size=6.6
text 300 75.4 "interconnect" center size=6.6
poly 130 7 330 7 330 33 130 33 thin fill=cream
text 230 17.4 "Storage-area network (shared storage)" center bold size=7.2
:::

Clusters are also used for **high-performance computing**. The application must be written to run in parallel (parallelization).

# 1.4 Operating-System Structure

## 1.4.1 Multiprogramming

One user cannot keep the CPU or the I/O devices busy all the time. **Multiprogramming increases CPU utilization** by organizing the jobs (code and data) so that the CPU **always has one to execute**.

- The OS keeps several jobs in memory at the same time. The jobs are first kept on the disk in the **job pool**.
- The OS picks one job in memory and begins to execute it. When the job has to wait, for example for an I/O operation, the OS **switches to another job**.
- When the first job finishes waiting, it gets the CPU back. As long as at least one job needs to execute, the CPU is never idle.

:::note Example 1 (gain by multiprogramming)
Two jobs each need 5 s of CPU, then 10 s of I/O on their own device, then 5 s of CPU. Compare the CPU utilization when they run one after the other and when they are multiprogrammed.
**One after the other:** each job takes 20 s, together 40 s. The CPU works 20 s. Utilization = 20/40 = **50%**.
**Multiprogrammed:** job 1 uses the CPU from 0 to 5 and does I/O from 5 to 15. Job 2 uses the CPU from 5 to 10 and does I/O from 10 to 20. Job 1 gets the CPU again from 15 to 20 and job 2 from 20 to 25. The CPU works 20 s out of 25 s. Utilization = 20/25 = **80%**.
:::

:::fig Multiprogramming: memory layout and use of the CPU
type: draw
size: 460 141
poly 22 107.6 118 107.6 118 129.6 22 129.6 thin fill=pink
text 70 116 "Operating system" center size=7.2
poly 22 85.6 118 85.6 118 107.6 22 107.6 thin fill=blue
text 70 94 "Job 1" center size=7.2
poly 22 63.6 118 63.6 118 85.6 22 85.6 thin fill=cream
text 70 72 "Job 2" center size=7.2
poly 22 41.6 118 41.6 118 63.6 22 63.6 thin fill=green
text 70 50 "Job 3" center size=7.2
poly 22 19.6 118 19.6 118 41.6 22 41.6 thin fill=grey
text 70 28 "Job 4" center size=7.2
text 20 129 "0" right size=6.6
text 70 7 "jobs in memory" center italic size=7
text 184 99 "Job 1" right bold size=7
text 184 69 "Job 2" right bold size=7
text 184 39 "CPU" right bold size=7
poly 190 92.6 236 92.6 236 110.6 190 110.6 thin fill=blue
text 213 99.2 "CPU" center size=6.8
poly 236 92.6 328 92.6 328 110.6 236 110.6 thin fill=white
text 282 99.2 "I/O" center size=6.8
poly 328 92.6 374 92.6 374 110.6 328 110.6 thin fill=blue
text 351 99.2 "CPU" center size=6.8
poly 236 62.6 282 62.6 282 80.6 236 80.6 thin fill=cream
text 259 69.2 "CPU" center size=6.8
poly 282 62.6 374 62.6 374 80.6 282 80.6 thin fill=white
text 328 69.2 "I/O" center size=6.8
poly 374 62.6 420 62.6 420 80.6 374 80.6 thin fill=cream
text 397 69.2 "CPU" center size=6.8
poly 190 32.6 236 32.6 236 50.6 190 50.6 thin fill=blue
text 213 39.2 "1" center size=6.8
poly 236 32.6 282 32.6 282 50.6 236 50.6 thin fill=cream
text 259 39.2 "2" center size=6.8
poly 282 32.6 328 32.6 328 50.6 282 50.6 thin fill=white
text 305 39.2 "idle" center size=6.8
poly 328 32.6 374 32.6 374 50.6 328 50.6 thin fill=blue
text 351 39.2 "1" center size=6.8
poly 374 32.6 420 32.6 420 50.6 374 50.6 thin fill=cream
text 397 39.2 "2" center size=6.8
text 190 23 "0" center size=6.4
text 236 23 "5" center size=6.4
text 282 23 "10" center size=6.4
text 328 23 "15" center size=6.4
text 374 23 "20" center size=6.4
text 420 23 "25" center size=6.4
text 305 9 "time in seconds (Example 1)" center italic size=6.8
:::

## 1.4.2 Time sharing (multitasking)

**Time sharing** is a logical extension of multiprogramming. The CPU executes several jobs by switching among them, but the switches occur **so often that the users can interact with each program while it is running**. The **response time** should be short, typically less than one second.

A program that is loaded into memory and executing is called a **process**. Time sharing leads to other needs:

- **Job scheduling:** if several jobs are ready to be brought into memory and there is not enough room, the system must choose among them.
- **CPU scheduling:** if several jobs are ready to run at the same time, the system must choose one.
- **Swapping:** processes are swapped in and out of main memory to the disk, to get a reasonable response time.
- **Virtual memory:** allows the execution of a process that is **not completely in memory**. Programs can be larger than the physical memory.
- **File system, disk management, protection, process synchronization and deadlock handling.**

:::note Example 2 (response time)
A time-sharing system has 40 users. Each gets a time slice of 20 ms, and switching takes 1 ms. How long does a user wait at the most between two turns?
One round = 40 × (20 + 1) = 840 ms = **0.84 s**. This is under one second, so the system feels interactive. With 100 users it would be 2.1 s, which is too slow.
:::

# 1.5 Operating-System Operations

Modern operating systems are **interrupt driven**. If there is nothing to do, the OS waits. Events are signalled by an interrupt or a trap. A **trap** (or exception) is a **software-generated interrupt** caused either by an **error** (division by zero, invalid memory access) or by a **request of a user program** for an OS service.

An error in one user program must not harm the other programs or the OS. This needs the following two things.

## 1.5.1 Dual-mode operation

The hardware provides at least **two modes of operation**: **user mode** and **kernel mode** (also called supervisor, system or privileged mode). A **mode bit** in the hardware shows the present mode: **kernel (0), user (1)**.

:::fig Transition from user mode to kernel mode and back
type: draw
size: 460 126.4
poly 40 67 420 67 420 111 40 111 thin fill=cream
poly 40 7 420 7 420 47 40 47 thin fill=pink
text 56 114.4 "user process" left italic size=7
text 418 98.4 "user mode (mode bit = 1)" right italic size=6.8
text 418 10.4 "kernel mode (mode bit = 0)" right italic size=6.8
poly 60 75 150 75 150 95 60 95 thin fill=white
text 105 82.6 "user process runs" center size=6.8
poly 180 75 250 75 250 95 180 95 thin fill=white
text 215 82.6 "system call" center size=6.8
poly 307 75 403 75 403 95 307 95 thin fill=white
text 355 82.6 "return from call" center size=6.8
arrow 150 85 179 85 navy
poly 210 21 310 21 310 41 210 41 thin fill=white
text 260 28.6 "execute the call" center size=6.8
arrow 222 74 240 42 red
text 212 54.4 "trap: mode bit = 0" right size=6.8
arrow 292 42 340 74 red
text 330 54.4 "return: mode bit = 1" left size=6.8
:::

- At boot time the hardware starts in kernel mode. The OS is loaded and starts user applications in user mode.
- Whenever a trap or interrupt occurs, the hardware switches to kernel mode (mode bit = 0). So whenever the OS gains control of the computer, it is in kernel mode.
- The OS always switches to user mode (mode bit = 1) before passing control to a user program.

Some machine instructions that may cause harm are **privileged instructions**. The hardware allows them **only in kernel mode**. If a user program tries to execute one, the hardware treats it as illegal and traps to the OS.

:::note Example 3 (privileged or not?)
Which of these should be privileged? (a) set the value of the timer, (b) read the clock, (c) clear memory of another process, (d) issue a trap instruction, (e) turn off interrupts, (f) access an I/O device directly.
**Privileged: (a), (c), (e), (f).** They can harm other programs or take the CPU away from the OS. Reading the clock and issuing a trap are harmless; the trap is just the way a user program asks for a service.
:::

## 1.5.2 Timer

A user program may get stuck in an infinite loop and never return control to the OS. To prevent this, a **timer** is used. It interrupts the computer after a specified period. A **variable timer** is made of a fixed-rate clock and a counter. The OS sets the counter. Every time the clock ticks, the counter is decremented. When it reaches 0, an interrupt occurs, and control goes to the OS. The OS may treat it as a fatal error or give the program more time. Instructions that change the timer are privileged.

:::note Example 4 (range of a timer)
A variable timer has a 1 ms clock and a 12-bit counter. Which intervals are possible?
2^{12} = 4096 values, so interrupts can be set at intervals from **1 ms to 4096 ms**, in steps of 1 ms.
:::

# 1.6 Process, Memory and Storage Management

## 1.6.1 Process management

A **program in execution is a process**. A program is a **passive** entity, like the contents of a file on the disk. A process is an **active** entity, with a **program counter** that gives the next instruction to execute. A process needs resources: CPU time, memory, files and I/O devices. A process is the unit of work in a system.

The OS is responsible for:

- scheduling processes and threads on the CPUs;
- creating and deleting both user and system processes;
- suspending and resuming processes;
- providing mechanisms for process synchronization;
- providing mechanisms for process communication.

## 1.6.2 Memory management

Main memory is a large array of words or bytes, each with its own address. It is the only large storage that the CPU can address and access directly. To improve CPU utilization and the speed of response, several programs are kept in memory. The OS is responsible for:

- keeping track of which parts of memory are being used and by whom;
- deciding which processes and data to move into and out of memory;
- allocating and deallocating memory space as needed.

## 1.6.3 Storage management

The OS gives a **uniform, logical view** of information storage. It hides the physical properties of the devices and defines a logical storage unit, the **file**.

**File-system management.** A file is a collection of related information defined by its creator. The OS is responsible for: creating and deleting files; creating and deleting directories; providing operations on files and directories; mapping files onto secondary storage; backing up files on stable (nonvolatile) media.

**Mass-storage management.** Main memory is small and volatile, so secondary storage must back it up. The OS is responsible for: **free-space management, storage allocation and disk scheduling**. Slower and cheaper **tertiary storage** (magnetic tapes, CD and DVD) is used for backups and rarely used data.

**Caching.** Information is normally kept in some storage, such as main memory. As it is used, it is copied into a **faster storage, the cache**, on a temporary basis. When a piece of information is needed, the cache is checked first. If it is there, it is used directly; if not, it is taken from the source and a copy is put in the cache.

:::fig Migration of the integer A from disk to register
type: draw
size: 460 45
poly 29 7 111 7 111 39 29 39 thin fill=grey
text 70 24.7 "Magnetic disk" center size=7.2
text 70 16.1 "A" center size=7.2
poly 149 7 231 7 231 39 149 39 thin fill=cream
text 190 24.7 "Main memory" center size=7.2
text 190 16.1 "A" center size=7.2
arrow 111 23 149 23 navy
poly 269 7 351 7 351 39 269 39 thin fill=blue
text 310 24.7 "Cache" center size=7.2
text 310 16.1 "A" center size=7.2
arrow 231 23 269 23 navy
poly 387 7 453 7 453 39 387 39 thin fill=pink
text 420 24.7 "Register" center size=7.2
text 420 16.1 "A" center size=7.2
arrow 351 23 387 23 navy
:::

After the integer A has been changed in the register, its value **differs** in the various levels until it is written back. In a multitasking system each process must get the **most recent value** of A. In a multiprocessor system, a copy of A may exist in several caches, and an update in one cache must be reflected in all the others: this is **cache coherency**, usually done by the hardware.

**I/O systems.** The OS hides the peculiarities of the hardware devices from the user. The I/O subsystem has:

- a memory-management component with **buffering, caching and spooling**;
- a general **device-driver interface**;
- **drivers** for specific hardware devices.

# 1.7 Protection and Security

- **Protection** is any mechanism for **controlling the access** of processes or users to the resources defined by a computer system. It must specify the controls and enforce them.
- **Security** defends a system from **external and internal attacks**: viruses and worms, denial-of-service attacks, identity theft and theft of service.

A system can have good protection and still be open to attack, for example if a user's password is stolen.

To distinguish among the users, the OS keeps a list of user names and **user identifiers (user IDs)**. In Windows this is the **security ID (SID)**. When a user logs in, authentication finds the ID, and it is attached to all the processes and threads of that user. **Group identifiers** allow a set of users to share access. A user sometimes needs to **escalate privileges** to get extra permissions for an activity. In UNIX the **setuid** attribute makes a program run with the user ID of the owner of the file.

# 1.8 Distributed Systems, Special-Purpose Systems and Computing Environments

## 1.8.1 Distributed systems

A **distributed system** is a collection of physically separate, possibly heterogeneous computer systems that are **networked** to give the users access to the resources the system maintains. It increases computation speed, functionality, data availability and reliability.

A **network** is a communication path between two or more systems. Networks are characterized by the distance between their nodes: **LAN** (within a room, a floor or a building), **MAN** (within a city), **WAN** (between cities or countries) and **small-area network** (Bluetooth, a few metres). A **network operating system** gives features such as file sharing over the network, but the computers act autonomously. A **distributed operating system** is less autonomous: the computers communicate closely enough to give the illusion that only a single OS controls the network.

## 1.8.2 Special-purpose systems

- **Real-time embedded systems.** Embedded computers are found in car engines, robots, microwave ovens. They have very specific tasks and usually run a **real-time OS**, which has **well-defined, fixed time constraints**. Processing must be done within these constraints, or the system fails. A robot arm must stop **before** it hits the car it is building.
- **Multimedia systems.** They handle audio and video files in addition to ordinary files. The frames must be delivered (streamed) according to time restrictions, for example 30 frames per second.
- **Handheld systems.** PDAs and cellular phones have **small memory, slow processors and small screens**, and work on batteries. The OS must manage memory efficiently and must not tax the processor.

## 1.8.3 Computing environments

- **Traditional computing:** office PCs connected to a network, with servers for files and printing. Now **portals** give web access to internal servers, and homes have fast data connections and firewalls.
- **Client-server computing:** server systems satisfy the requests of client systems. A **compute-server** performs an action, such as reading data from a database, and sends back the results. A **file-server** lets clients create, update, read and delete files.
- **Peer-to-peer computing:** all nodes are considered **peers**. Each may act as a client or a server. There is no single server that can become a bottleneck. A node finds a service either through a **central lookup service** or by **broadcasting** a request to all other nodes with a discovery protocol.
- **Web-based computing:** PCs, handhelds and phones give access to the web. **Load balancers** distribute the network connections among a group of similar servers.

:::fig Client-server and peer-to-peer computing
type: draw
size: 460 107.6
poly 26 72.6 74 72.6 74 90.6 26 90.6 thin fill=blue
text 50 79.1 "client" center size=7
line 50 72.6 50 57.6 navy
poly 86 72.6 134 72.6 134 90.6 86 90.6 thin fill=blue
text 110 79.1 "client" center size=7
line 110 72.6 110 57.6 navy
poly 146 72.6 194 72.6 194 90.6 146 90.6 thin fill=blue
text 170 79.1 "client" center size=7
line 170 72.6 170 57.6 navy
line 30 57.6 190 57.6 navy thick
text 60 48 "network" center italic size=6.6
line 110 57.6 110 41.6 navy
poly 80 18.6 140 18.6 140 40.6 80 40.6 thin fill=pink
text 110 26.9 "server" center bold size=7.4
text 110 7 "(a) client-server" center bold size=7.2
line 270 81.6 345 93.6 thin
line 270 81.6 420 77.6 thin
line 270 81.6 400 31.6 thin
line 270 81.6 300 29.6 thin
line 345 93.6 420 77.6 thin
line 345 93.6 400 31.6 thin
line 345 93.6 300 29.6 thin
line 420 77.6 400 31.6 thin
line 420 77.6 300 29.6 thin
line 400 31.6 300 29.6 thin
poly 250 73.6 290 73.6 290 89.6 250 89.6 thin fill=green
text 270 79.1 "peer" center size=7
poly 325 85.6 365 85.6 365 101.6 325 101.6 thin fill=green
text 345 91.1 "peer" center size=7
poly 400 69.6 440 69.6 440 85.6 400 85.6 thin fill=green
text 420 75.1 "peer" center size=7
poly 380 23.6 420 23.6 420 39.6 380 39.6 thin fill=green
text 400 29.1 "peer" center size=7
poly 280 21.6 320 21.6 320 37.6 280 37.6 thin fill=green
text 300 27.1 "peer" center size=7
text 345 7 "(b) peer-to-peer" center bold size=7.2
:::

# 1.9 Operating-System Services

An OS provides an environment for the execution of programs. It offers services to programs and to their users.

:::fig A view of operating-system services
type: draw
size: 460 168
poly 35 144 425 144 425 162 35 162 thin fill=cream
text 230 150.3 "user and other system programs" center bold size=7.4
poly 35 122 425 122 425 140 35 140 thin fill=blue
text 95 128.4 "GUI" center size=7
text 230 128.4 "batch" center size=7
text 365 128.4 "command line" center size=7
poly 35 101 425 101 425 117 35 117 thin fill=pink
text 230 106.3 "system calls" center bold size=7.4
poly 35 26 425 26 425 96 35 96 thin fill=grey
text 230 84.4 "services" center bold size=7.4
poly 38 58 126 58 126 80 38 80 thin fill=white
text 82 70.9 "program" center size=6.6
text 82 62.3 "execution" center size=6.6
poly 136 58 224 58 224 80 136 80 thin fill=white
text 180 70.9 "I/O" center size=6.6
text 180 62.3 "operations" center size=6.6
poly 234 58 322 58 322 80 234 80 thin fill=white
text 278 70.9 "file" center size=6.6
text 278 62.3 "systems" center size=6.6
poly 332 58 420 58 420 80 332 80 thin fill=white
text 376 70.9 "communi-" center size=6.6
text 376 62.3 "cation" center size=6.6
poly 38 32 126 32 126 54 38 54 thin fill=white
text 82 44.9 "resource" center size=6.6
text 82 36.3 "allocation" center size=6.6
poly 136 32 224 32 224 54 136 54 thin fill=white
text 180 40.6 "accounting" center size=6.6
poly 234 32 322 32 322 54 234 54 thin fill=white
text 278 44.9 "error" center size=6.6
text 278 36.3 "detection" center size=6.6
poly 332 32 420 32 420 54 332 54 thin fill=white
text 376 44.9 "protection" center size=6.6
text 376 36.3 "and security" center size=6.6
poly 35 7 425 7 425 23 35 23 thin fill=green
text 230 12.3 "hardware" center bold size=7.4
:::

**Services that are helpful to the user:**

1. **User interface.** Command-line interface (CLI), batch interface (commands in files), or graphical user interface (GUI).
2. **Program execution.** The system must load a program into memory, run it, and end it, either normally or abnormally (indicating an error).
3. **I/O operations.** A running program may need a file or an I/O device. For efficiency and protection, users cannot control I/O devices directly.
4. **File-system manipulation.** Programs read, write, create, delete and search files and directories, and list file information. Permissions control the access.
5. **Communications.** Processes exchange information, on the same computer or over a network, by **shared memory** or by **message passing**.
6. **Error detection.** Errors may occur in the CPU and memory hardware (power failure), in I/O devices (no paper in the printer) and in the user program (arithmetic overflow). For each type the OS should take the right action.

**Services for the efficient operation of the system:**

7. **Resource allocation.** CPU cycles, main memory, file storage and I/O devices are given to several users or jobs.
8. **Accounting.** The system keeps track of which users use how much and what kinds of resources, for billing or statistics.
9. **Protection and security.** All access to system resources is controlled. Security starts with each user authenticating, usually with a password.

## 1.9.1 User and operating-system interface

**Command interpreter (CLI).** On systems with several command interpreters, they are known as **shells**: Bourne shell, C shell, Bourne-Again shell (bash), Korn shell. The main function is to **get and execute the next command** of the user. There are two ways to implement commands:

- The command interpreter **itself contains the code** to execute the command. Then the number of commands determines its size.
- Most commands are implemented by **system programs** (used by UNIX). The interpreter only uses the command to find a file, load it into memory and execute it. For `rm file.txt` it searches for a file called `rm`, loads it and runs it with the parameter `file.txt`. New commands can be added easily by creating new files.

**Graphical user interface (GUI).** Users employ a mouse-based **window-and-menu** system with a **desktop**. Moving the mouse to an **icon** and clicking can start a program, select a file or directory (folder), or pull down a menu. The GUI first appeared at **Xerox PARC** in the early 1970s and became widespread with the Apple Macintosh in the 1980s. Smartphones use a **touch screen**.

| Point | CLI | GUI |
|---|---|---|
| Input | Typed commands | Mouse, touch, icons, menus |
| Learning | Commands must be remembered | Easy for new users |
| Repeated work | Easy: commands can be put in a file (shell script) | Many clicks |
| Use of resources | Little | More memory and graphics |

# 1.10 System Calls

**System calls provide an interface to the services** made available by an OS. They are generally available as routines written in C and C++; low-level tasks may need assembly language.

**Example.** A simple program that reads the data of one file and copies them to another file uses many system calls:

:::fig System calls used to copy a file
type: draw
size: 460 160
poly 65 139 395 139 395 154 65 154 thin fill=blue
text 230 144.1 "Acquire the input file name: write a prompt, accept the input" center size=6.8
poly 65 117 395 117 395 132 65 132 thin fill=blue
text 230 122.1 "Acquire the output file name: write a prompt, accept the input" center size=6.8
arrow 230 139 230 132 navy
poly 65 95 395 95 395 110 65 110 thin fill=cream
text 230 100.1 "Open the input file (if it does not exist: abort)" center size=6.8
arrow 230 117 230 110 navy
poly 65 73 395 73 395 88 65 88 thin fill=cream
text 230 78.1 "Create the output file (if it exists: abort or replace)" center size=6.8
arrow 230 95 230 88 navy
poly 65 51 395 51 395 66 65 66 thin fill=green
text 230 56.1 "Loop: read from the input file, write to the output file, until the read fails" center size=6.8
arrow 230 73 230 66 navy
poly 65 29 395 29 395 44 65 44 thin fill=cream
text 230 34.1 "Close the output file and write a completion message on the screen" center size=6.8
arrow 230 51 230 44 navy
poly 65 7 395 7 395 22 65 22 thin fill=pink
text 230 12.1 "Terminate normally" center size=6.8
arrow 230 29 230 22 navy
:::

## 1.10.1 Application programming interface (API)

Programmers rarely see this level of detail. They design programs according to an **API**: a set of functions that are available to the programmer, with the parameters and the return values. Common APIs are the **Win32 API** for Windows, the **POSIX API** for UNIX, Linux and Mac OS X, and the **Java API** for the Java virtual machine. For example, `CreateProcess()` of the Win32 API calls the system call `NTCreateProcess()` in the Windows kernel.

Reasons for using an API and not the actual system calls:

- **Portability:** the program can compile and run on any system that supports the same API.
- **Simplicity:** actual system calls are more detailed and more difficult to work with.

For example, the function to read from a file in the POSIX API is

```
#include <unistd.h>
ssize_t read(int fd, void *buf, size_t count);
```

Here **fd** is the file descriptor, **buf** the buffer into which the data are read, and **count** the maximum number of bytes. The return value is the number of bytes read, 0 at the end of the file, and −1 for an error.

**System-call interface.** The run-time support system of most programming languages has a **system-call interface**, which links to the system calls of the OS. A **number** is associated with each system call, and the interface keeps a **table indexed by these numbers**. It calls the intended system call in the kernel and returns the status and any return values. The caller needs to know nothing about how the system call is implemented.

:::fig Handling of the open() system call
type: draw
size: 460 152
poly 80 120 380 120 380 146 80 146 thin fill=cream
text 110 130.4 "user application" left bold size=7.2
text 300 130.4 "open()" center bold size=7.6
poly 80 90 380 90 380 108 80 108 thin fill=blue
text 230 96.3 "system-call interface" center bold size=7.4
poly 80 7 380 7 380 79 80 79 thin fill=pink
arrow 300 119 300 109 navy
text 24 130.4 "user" left italic size=7
text 24 40.4 "kernel" left italic size=7
line 20 113 440 113 cons
poly 128 57 172 57 172 73 128 73 thin fill=white
text 150 62.5 "..." center size=7
poly 128 41 172 41 172 57 128 57 thin fill=green
text 150 46.5 "i" center size=7
poly 128 25 172 25 172 41 128 41 thin fill=white
text 150 30.5 "..." center size=7
text 150 72.4 "" center size=6
arrow 172 49 250 49 navy
poly 252 25 368 25 368 69 252 69 thin fill=white
text 310 53.2 "implementation of" center size=6.8
text 310 44.6 "the open() call" center size=6.8
text 310 36 "... return" center size=6.8
arrow 215 90 160 74 navy
arrow 384 71 384 90 navy
text 389 78.4 "return" left size=6.4
line 368 47 384 47 navy
line 384 47 384 73 navy
arrow 330 109 330 119 navy
:::

For example, a C program calls the library function `printf()`. The C library takes this call and invokes the necessary system call, `write()`. It takes the value returned by `write()` and passes it back to the user program.

## 1.10.2 Passing parameters

Three general methods are used to pass parameters to the OS:

1. Pass the parameters in **registers**. This is the simplest, but there may be more parameters than registers.
2. Store the parameters in a **block or table in memory** and pass the **address of the block** in a register. Linux and Solaris use this approach.
3. The program **pushes** the parameters onto the **stack**, and the OS pops them off.

The block and stack methods do not limit the number or the length of the parameters.

:::fig Passing the parameters as a table
type: draw
size: 460 99
poly 40 7 160 7 160 93 40 93 thin fill=cream
text 100 81.4 "user program" center bold size=7.4
poly 50 53 150 53 150 71 50 71 thin fill=green
text 100 64.1 "X: parameters" center size=6.2
text 100 55.5 "for the call" center size=6.2
text 100 33.4 "load address X" center size=7
text 100 21.4 "system call 13" center size=7
poly 210 37 270 37 270 63 210 63 thin fill=blue
text 240 47.3 "X" center bold size=7.6
text 240 67.4 "register" center italic size=6.8
poly 322 7 438 7 438 93 322 93 thin fill=pink
text 380 81.4 "operating system" center bold size=7.4
text 380 53.8 "use the parameters" center size=7
text 380 45.2 "from table X" center size=7
text 380 21.4 "code for call 13" center size=7
arrow 160 40 209 48 navy
arrow 270 50 321 50 navy
arrow 160 20 321 20 red
:::

# 1.11 Types of System Calls

System calls can be grouped into **six major categories**:

| Category | Calls |
|---|---|
| **Process control** | end, abort; load, execute; create process, terminate process; get and set process attributes; wait for time; wait event, signal event; allocate and free memory |
| **File management** | create file, delete file; open, close; read, write, reposition; get and set file attributes |
| **Device management** | request device, release device; read, write, reposition; get and set device attributes; logically attach or detach devices |
| **Information maintenance** | get or set time or date; get or set system data; get or set process, file or device attributes |
| **Communications** | create, delete communication connection; send, receive messages; transfer status information; attach or detach remote devices |
| **Protection** | get and set permissions of files and other resources; allow or deny access of users |

**Examples of Windows and UNIX system calls:**

| Category | Windows | UNIX |
|---|---|---|
| Process control | `CreateProcess()`, `ExitProcess()`, `WaitForSingleObject()` | `fork()`, `exit()`, `wait()` |
| File manipulation | `CreateFile()`, `ReadFile()`, `WriteFile()`, `CloseHandle()` | `open()`, `read()`, `write()`, `close()` |
| Device manipulation | `SetConsoleMode()`, `ReadConsole()`, `WriteConsole()` | `ioctl()`, `read()`, `write()` |
| Information maintenance | `GetCurrentProcessID()`, `SetTimer()`, `Sleep()` | `getpid()`, `alarm()`, `sleep()` |
| Communication | `CreatePipe()`, `CreateFileMapping()`, `MapViewOfFile()` | `pipe()`, `shmget()`, `mmap()` |
| Protection | `SetFileSecurity()`, `SetSecurityDescriptorGroup()` | `chmod()`, `umask()`, `chown()` |

**Process control.** A running program needs to halt normally (`end`) or abnormally (`abort`). It may load and execute another program. MS-DOS is a **single-tasking** system: the command interpreter loads the program into memory, writing over most of itself. FreeBSD is a **multitasking** system: the shell creates a new process with `fork()`, and the selected program is loaded by `exec()`. The shell then waits for the process or runs it in the background.

**Communication.** There are two models:

- **Message passing:** the processes exchange messages directly or through a mailbox. A connection must be opened first. It is useful for small amounts of data, because no conflicts have to be avoided, and it is easier between computers.
- **Shared memory:** the processes create and attach to a region of memory that both can use. It gives maximum speed and convenience, but there are problems of protection and synchronization.

# 1.12 System Programs

**System programs** (system utilities) provide a convenient environment for program development and execution. Some are simply user interfaces to system calls; others are more complex.

- **File management:** create, delete, copy, rename, print, dump and list files and directories.
- **Status information:** date, time, available memory or disk space, number of users; detailed performance and debugging information. Some systems have a **registry** to store configuration information.
- **File modification:** text editors, commands to search the contents of files.
- **Programming-language support:** compilers, assemblers, debuggers and interpreters.
- **Program loading and execution:** loaders, linkage editors, debugging systems.
- **Communications:** programs to create virtual connections among processes, users and computers: e-mail, web browsing, remote login, file transfer.

Most operating systems are also supplied with **application programs**, such as web browsers, word processors, spreadsheets and games. The view of the OS seen by most users is given by the system and application programs, not by the actual system calls.

# 1.13 Operating-System Design and Implementation

## 1.13.1 Design goals

The first problem is to define goals and specifications. At the highest level the design depends on the hardware and the type of system: batch, time shared, single user, multiuser, distributed, real time or general purpose. The requirements are of two groups:

- **User goals:** convenient to use, easy to learn, reliable, safe and fast.
- **System goals:** easy to design, implement and maintain; flexible, reliable, error free and efficient.

There is no unique solution. The specifications are vague and may be interpreted in various ways, so different systems exist for different environments.

## 1.13.2 Mechanisms and policies

- A **mechanism** determines **how to do** something.
- A **policy** determines **what will be done**.

For example, the timer is a mechanism for CPU protection. How long the timer is set for a particular user is a policy decision. The **separation of policy from mechanism** gives flexibility: policies are likely to change across places or over time. If they are separate, a change in policy needs only a change of some parameters.

## 1.13.3 Implementation

At first operating systems were written in **assembly language**. Now they are most often written in a **higher-level language**, such as C or C++. Linux and Windows are written mostly in C, with some small sections of assembly code for device drivers and for saving and restoring registers.

- **Advantages:** the code is written faster, is more compact, easier to understand and debug, and far easier to **port** to other hardware. Improvements in compiler technology improve the whole OS by simple recompilation.
- **Disadvantages:** possibly reduced speed and increased storage. This is not a major issue now: major improvements come from better data structures and algorithms.

# 1.14 Operating-System Structure

## 1.14.1 Simple structure

Many systems started small and grew beyond their original scope, without a well-defined structure. In **MS-DOS** the interfaces and levels of functionality are not well separated. Application programs can access the basic I/O routines and write directly to the display and disk drives. So a faulty program can crash the entire system. The original **UNIX** was also limited by hardware. It has two separable parts: the **kernel** and the **system programs**. Everything below the system-call interface and above the hardware is the kernel, an enormous amount of functionality in one level. This **monolithic** structure was difficult to implement and maintain.

:::fig Structure of MS-DOS and of the traditional UNIX system
type: draw
size: 460 137.6
poly 35 111.6 185 111.6 185 131.6 35 131.6 thin fill=cream
text 110 119.1 "application program" center size=7
poly 35 83.6 185 83.6 185 103.6 35 103.6 thin fill=blue
text 110 91.1 "resident system program" center size=7
poly 35 55.6 185 55.6 185 75.6 35 75.6 thin fill=pink
text 110 63.1 "MS-DOS device drivers" center size=7
poly 35 27.6 185 27.6 185 47.6 35 47.6 thin fill=grey
text 110 35.1 "ROM BIOS device drivers" center size=7
arrow 110 111.6 110 103.6 navy
arrow 110 83.6 110 75.6 navy
arrow 110 55.6 110 47.6 navy
pline 36 121.6 22 121.6 22 65.6 navy
arrow 22 65.6 34 65.6 navy
pline 184 121.6 200 121.6 200 37.6 navy
arrow 200 37.6 186 37.6 navy
text 110 7 "(a) MS-DOS" center bold size=7.2
poly 245 115.6 435 115.6 435 131.6 245 131.6 thin fill=white
text 340 121.1 "the users" center size=7
poly 245 96.6 435 96.6 435 114.6 245 114.6 thin fill=cream
text 340 103.1 "shells, compilers, system libraries" center size=7
poly 245 80.6 435 80.6 435 94.6 245 94.6 thin fill=green
text 340 85.2 "system-call interface to the kernel" center size=6.6
poly 245 51.6 435 51.6 435 79.6 245 79.6 thin fill=pink
text 340 67.6 "signals, file system, swapping, block I/O," center size=6.4
text 340 59 "CPU scheduling, page replacement, drivers" center size=6.4
poly 245 36.6 435 36.6 435 50.6 245 50.6 thin fill=green
text 340 41.2 "kernel interface to the hardware" center size=6.6
poly 245 19.6 435 19.6 435 35.6 245 35.6 thin fill=grey
text 340 25.2 "terminals, disks, tapes, memory" center size=6.8
text 340 7 "(b) traditional UNIX" center bold size=7.2
:::

## 1.14.2 Layered approach

The OS is broken up into a number of **layers (levels)**. The bottom layer (**layer 0**) is the **hardware**; the highest (**layer N**) is the **user interface**. Each layer uses the functions and services of **only lower-level layers**.

:::fig A layered operating system
type: draw
size: 460 177
circle 150 89 82 thin fill=cream
circle 150 89 62 thin fill=blue
circle 150 89 42 thin fill=green
circle 150 89 22 thin fill=pink
text 150 86.4 "hardware" center bold size=6.8
text 150 118.4 "layer 1" center size=6.8
text 150 138.4 "..." center bold size=8
text 150 157.4 "layer N" center size=6.8
line 176 161 262 161 thin
text 266 158.4 "layer N: user interface" left size=7.2
line 176 123 262 123 thin
text 266 120.4 "layer 1: uses only layer 0" left size=7.2
line 172 89 262 89 thin
text 266 86.4 "layer 0: hardware" left size=7.2
:::

- **Advantage:** simple construction and debugging. The first layer can be debugged using only the hardware. Then the second is debugged, knowing that the first works correctly. If an error is found during the debugging of a layer, the error must be on that layer.
- **Difficulties:** the layers must be **defined carefully**, because a layer can use only lower-level layers. Layered systems tend to be **less efficient**: a user program that does I/O passes through several layers, and each adds overhead.

## 1.14.3 Microkernels

In the mid-1980s Carnegie Mellon University developed **Mach**, which modularized the kernel with the **microkernel** approach. All **nonessential components are removed from the kernel** and implemented as system-level and user-level programs. The kernel is small. It typically provides minimal **process and memory management** and a **communication facility**. The main function is communication between the client program and the services, which also run in user space, by **message passing**.

:::fig A microkernel system: services run in user space
type: draw
size: 460 120
text 20 97.4 "user mode" left italic size=6.8
text 20 43.4 "kernel mode" left italic size=6.8
line 20 72 440 72 cons
poly 78 86 152 86 152 114 78 114 thin fill=cream
text 115 101.8 "application" center bold size=7
text 115 93.2 "program" center bold size=7
poly 178 86 252 86 252 114 178 114 thin fill=blue
text 215 101.8 "file" center bold size=7
text 215 93.2 "server" center bold size=7
poly 263 86 337 86 337 114 263 114 thin fill=blue
text 300 101.8 "device" center bold size=7
text 300 93.2 "driver" center bold size=7
poly 348 86 422 86 422 114 348 114 thin fill=blue
text 385 101.8 "memory" center bold size=7
text 385 93.2 "server" center bold size=7
poly 95 33 425 33 425 59 95 59 thin fill=pink
text 260 43.5 "microkernel: messages | memory management | CPU scheduling" center bold size=7
arrow 115 86 140 60 red
arrow 190 60 212 85 red
text 116 61.4 "" center size=6
text 164 76.4 "message" left italic size=6.6
poly 95 7 425 7 425 25 95 25 thin fill=green
text 260 13.3 "hardware" center bold size=7.4
:::

- **Advantages:** easy to **extend**, because new services are added to user space without changing the kernel; easy to port; more **security and reliability**, because most services run as user processes. If a service fails, the rest of the OS remains untouched.
- **Disadvantage:** performance may decrease because of the increased system-function overhead (messages and mode switches).

Examples: Mach, QNX, Tru64 UNIX.

## 1.14.4 Modules

Perhaps the best present method uses object-oriented techniques to create a **modular kernel**. The kernel has a set of core components and links in additional services **dynamically**, at boot time or during run time (**loadable kernel modules**). This is common in Solaris, Linux and Mac OS X.

:::fig Solaris loadable modules
type: draw
size: 460 157
line 230 80 230 142 thin
line 230 80 370 114 thin
line 230 80 390 58 thin
line 230 80 300 16 thin
line 230 80 160 16 thin
line 230 80 70 58 thin
line 230 80 90 114 thin
poly 178 133 282 133 282 151 178 151 thin fill=blue
text 230 139.6 "scheduling classes" center size=6.8
poly 318 105 422 105 422 123 318 123 thin fill=blue
text 370 111.6 "file systems" center size=6.8
poly 338 49 442 49 442 67 338 67 thin fill=blue
text 390 55.6 "loadable system calls" center size=6.8
poly 248 7 352 7 352 25 248 25 thin fill=blue
text 300 13.6 "executable formats" center size=6.8
poly 108 7 212 7 212 25 108 25 thin fill=blue
text 160 13.6 "STREAMS modules" center size=6.8
poly 18 49 122 49 122 67 18 67 thin fill=blue
text 70 55.6 "miscellaneous modules" center size=6.8
poly 38 105 142 105 142 123 38 123 thin fill=blue
text 90 111.6 "device and bus drivers" center size=6.8
poly 182 65 278 65 278 95 182 95 thin fill=pink
text 230 77.2 "core kernel" center bold size=7.8
:::

It is like a layered system, because each section has defined, protected interfaces. But it is **more flexible**, because any module can call any other module. It is like a microkernel, because the primary module has only core functions. But it is **more efficient**, because modules do not need message passing to communicate.

**Mac OS X** uses a **hybrid structure**: a layered system in which one layer is the Mach microkernel. The kernel environment has Mach (memory management, remote procedure calls, message passing, thread scheduling) and the BSD component (command-line interface, networking, file systems, POSIX APIs).

| Structure | Main idea | Example |
|---|---|---|
| **Simple (monolithic)** | Little structure; everything in one level | MS-DOS, original UNIX |
| **Layered** | Each layer uses only lower layers | THE system |
| **Microkernel** | Smallest kernel, services in user space, messages | Mach, QNX |
| **Modules** | Core kernel and loadable modules | Solaris, Linux |

# 1.15 Virtual Machines

The idea of a **virtual machine (VM)** is to **abstract the hardware of a single computer** (CPU, memory, disk drives, network cards) into several different execution environments. This creates the illusion that each environment runs on its **own private computer**.

A **host** OS is the main OS in a system. **Guest** operating systems run on the virtual machines. Each guest process is given a virtual copy of the underlying computer.

:::fig System models: without and with virtual machines
type: draw
size: 460 136.6
poly 40 112.6 150 112.6 150 130.6 40 130.6 thin fill=cream
text 95 119.1 "processes" center size=7
poly 40 89.6 150 89.6 150 109.6 40 109.6 thin fill=pink
text 95 96.9 "kernel" center bold size=7.4
poly 40 22.6 150 22.6 150 40.6 40 40.6 thin fill=green
text 95 28.9 "hardware" center bold size=7.4
text 95 75 "programming interface" center italic size=6.4
arrow 95 71.6 95 41.6 navy
text 95 7 "(a) simple machine" center bold size=7.2
poly 199 112.6 271 112.6 271 130.6 199 130.6 thin fill=cream
text 235 119.1 "processes" center size=7
poly 199 89.6 271 89.6 271 109.6 199 109.6 thin fill=pink
text 235 96.9 "kernel" center bold size=7.4
poly 199 71.6 271 71.6 271 87.6 199 87.6 thin fill=white
text 235 77 "VM1" center bold size=7.2
line 235 71.6 235 64.6 navy
poly 279 112.6 351 112.6 351 130.6 279 130.6 thin fill=cream
text 315 119.1 "processes" center size=7
poly 279 89.6 351 89.6 351 109.6 279 109.6 thin fill=pink
text 315 96.9 "kernel" center bold size=7.4
poly 279 71.6 351 71.6 351 87.6 279 87.6 thin fill=white
text 315 77 "VM2" center bold size=7.2
line 315 71.6 315 64.6 navy
poly 359 112.6 431 112.6 431 130.6 359 130.6 thin fill=cream
text 395 119.1 "processes" center size=7
poly 359 89.6 431 89.6 431 109.6 359 109.6 thin fill=pink
text 395 96.9 "kernel" center bold size=7.4
poly 359 71.6 431 71.6 431 87.6 359 87.6 thin fill=white
text 395 77 "VM3" center bold size=7.2
line 395 71.6 395 64.6 navy
poly 199 46.6 431 46.6 431 64.6 199 64.6 thin fill=blue
text 315 53 "virtual-machine implementation" center bold size=7.2
poly 199 22.6 431 22.6 431 40.6 199 40.6 thin fill=green
text 315 28.9 "hardware" center bold size=7.4
line 315 46.6 315 40.6 navy
text 315 7 "(b) virtual machine" center bold size=7.2
:::

Virtual machines first appeared commercially on IBM mainframes with the **VM operating system** in 1972.

**Benefits:**

1. **Protection:** the host is protected from the virtual machines, and the virtual machines are protected from one another. A virus inside a guest may damage that OS, but not the host or the other guests.
2. **Research and development:** changing an OS is difficult and must be tested carefully. System programmers get their own virtual machine, and normal operation need not be disrupted.
3. **Several operating systems** can run on the same machine at the same time. Programs can be ported and tested easily.
4. **System consolidation:** two or more separate systems run in virtual machines on one system. The resources are used better.

**Implementation.** The virtual-machine software runs in kernel mode, and the virtual machine itself runs in user mode. So there must be a **virtual user mode** and a **virtual kernel mode**, both running in physical user mode. When a guest program makes a system call, control goes to the virtual-machine monitor in the real machine. It changes the register contents and program counter of the virtual machine to simulate the effect of the call. Modern CPUs give hardware support for this, such as the host and guest modes of AMD-V.

In **para-virtualization** the guest is given a system that is **similar but not identical** to the guest's preferred system. The guest must be modified. The gain is more efficient use of resources.

**Examples:**

- **VMware Workstation** runs as an application on a host OS such as Windows or Linux. It lets the host run several guest operating systems at the same time. A guest can be copied by copying a file.
- **Java virtual machine (JVM).** A Java program is compiled into **bytecode** (.class files), which is **architecture neutral** and runs on any implementation of the JVM. The JVM has a **class loader** and an **interpreter**. The loader checks that the .class file is valid bytecode and does not overflow the stack or do pointer arithmetic. The JVM also manages memory automatically by **garbage collection**. A faster technique is a **just-in-time (JIT) compiler**, which turns the bytecodes into native machine language.

:::fig The Java virtual machine
type: draw
size: 460 65
poly 26 29 106 29 106 59 26 59 thin fill=cream
text 66 45.8 "Java program" center size=7
text 66 37.2 ".class files" center size=7
poly 145 29 215 29 215 59 145 59 thin fill=blue
text 180 41.5 "class loader" center size=7
arrow 106 44 145 44 navy
poly 253 29 327 29 327 59 253 59 thin fill=pink
text 290 45.8 "Java" center size=7
text 290 37.2 "interpreter" center size=7
arrow 215 44 253 44 navy
poly 362 29 448 29 448 59 362 59 thin fill=green
text 405 45.8 "host system" center size=7
text 405 37.2 "(OS and hardware)" center size=7
arrow 327 44 362 44 navy
poly 53 7 137 7 137 21 53 21 thin fill=cream
text 95 11.8 "Java API .class files" center size=6.2
arrow 138 14 170 28 navy
:::

# 1.16 Debugging, Generation and System Boot

## 1.16.1 Operating-system debugging

**Debugging** is the activity of finding and fixing errors (bugs) in a system, in hardware and in software. **Performance tuning** removes processing bottlenecks.

- **Failure analysis.** If a process fails, most systems write the error information to a **log file**. They can also take a **core dump**, a capture of the memory of the process, for a debugger. A kernel failure is called a **crash**. The error information is saved in a log file and the memory state in a **crash dump**.
- **Performance tuning.** The OS must have some means of measuring and showing the behaviour of the system. It may write **trace listings** of interesting events, or have interactive tools, such as `top` in UNIX and the Windows Task Manager.
- **DTrace** (Solaris 10) is a facility that **dynamically adds probes** to a running system, both in user processes and in the kernel.

## 1.16.2 Operating-system generation

An OS is usually designed to run on **any of a class of machines**, with many configurations. The system must then be configured or generated for each specific computer site. This is **system generation (SYSGEN)**. The SYSGEN program finds out:

- What CPU is to be used, and what options are installed?
- How will the boot disk be formatted: how many partitions, and what goes into each?
- How much memory is available?
- What devices are available: device number, interrupt number, type?
- What OS options are wanted: number and size of buffers, type of CPU scheduling, maximum number of processes?

The information can be used in three ways: to modify the source code and **compile** the OS completely; to select modules from a precompiled library and **link** them; or to make the system completely **table driven**, with the selection at execution time.

## 1.16.3 System boot

The procedure of starting a computer by loading the kernel is **booting**. When the CPU receives a reset event (power up or reboot), the instruction register is loaded with a predefined memory location, and execution starts there. At that location is the initial **bootstrap program**, in ROM, because the RAM is in an unknown state at system startup. ROM needs no initialization and cannot be infected by a virus.

:::fig Steps of the system boot
type: draw
size: 460 125
poly 65 103 395 103 395 119 65 119 thin fill=pink
text 230 108.5 "Power on or reset: the CPU jumps to a fixed address in ROM" center size=7
poly 65 79 395 79 395 95 65 95 thin fill=blue
text 230 84.5 "Bootstrap program: diagnostics; set up registers, controllers and memory" center size=7
arrow 230 103 230 95 navy
poly 65 55 395 55 395 71 65 71 thin fill=cream
text 230 60.5 "Read block 0 (the boot block) of the boot disk into memory and run it" center size=7
arrow 230 79 230 71 navy
poly 65 31 395 31 395 47 65 47 thin fill=cream
text 230 36.5 "Load the larger boot program, which finds and loads the kernel" center size=7
arrow 230 55 230 47 navy
poly 65 7 395 7 395 23 65 23 thin fill=green
text 230 12.5 "The kernel starts, creates the first process and waits for events" center size=7
arrow 230 31 230 23 navy
:::

- The bootstrap program runs **diagnostics** to determine the state of the machine. If they pass, it initializes the registers, the device controllers and the main memory.
- For a large OS the bootstrap loader is in firmware and the OS is on the disk. The bootstrap code reads a single block at a fixed location (block 0), the **boot block**, into memory and executes it. The program in the boot block may load the entire OS or, more often, a longer bootstrap program. **GRUB** is an example for Linux.
- A disk that has a boot partition is a **boot disk** or system disk.
- Small systems, such as cellular phones and game consoles, store the entire OS in ROM or **EPROM** (firmware).

# 1.17 Practice (with answers)

:::panel
1. **Name the two roles of an OS in the system view.** Resource allocator and control program.
2. **What is the difference between an interrupt and a trap?** An interrupt comes from the hardware at any time. A trap is generated by software: an error or a system call.
3. **How many interrupts are needed to move a 4 KB block (a) with one interrupt per byte, (b) with DMA?** 4096; 1.
4. **What is the value of the mode bit in kernel mode?** 0.
5. **Two jobs each need 4 s of CPU, 4 s of I/O and 4 s of CPU. What is the best total time with multiprogramming?** 16 s: job 1 uses the CPU from 0 to 4 and 8 to 12, job 2 from 4 to 8 and 12 to 16. The CPU is always busy.
6. **To which category do `chmod()`, `fork()` and `pipe()` belong?** Protection, process control, communications.
7. **"A user may use the CPU for 2 hours a day." Is this a mechanism or a policy?** A policy. The timer that enforces it is the mechanism.
8. **Why is a microkernel slower than a monolithic kernel?** Services communicate by messages, which need extra copying and mode switches.
9. **Why must the bootstrap program be in ROM?** The contents of RAM are unknown at power up.
10. **Which clustering has a hot-standby machine?** Asymmetric clustering.
:::

# Quick Revision

:::panel
- OS = intermediary between user and hardware; kernel = the program that always runs.
- Bootstrap program in firmware loads the kernel. Events are signalled by interrupts.
- Storage hierarchy: registers, cache, main memory, solid-state disk, magnetic disk, optical disk, tapes.
- Multiprocessor: throughput, economy of scale, reliability. SMP: all are peers.
- Multiprogramming keeps the CPU busy; time sharing gives interaction.
- Mode bit: kernel 0, user 1. Privileged instructions only in kernel mode. Timer protects the CPU.
- System calls: process control, files, devices, information, communications, protection.
- Parameters: registers, block in memory, stack.
- Mechanism = how; policy = what.
- Structures: simple, layered, microkernel, modules.
- Virtual machine: guest systems on one host. JVM runs bytecode.
- Boot: ROM bootstrap, boot block, kernel, first process.
:::

# 1.18 Important Exam Questions

:::panel
1. Define an operating system. Explain the user view and the system view.
2. Explain the computer-system organization with interrupts and the storage hierarchy.
3. Explain multiprocessor and clustered systems with diagrams.
4. Distinguish between multiprogramming and time sharing.
5. Explain dual-mode operation with a diagram. What is the use of the timer?
6. Explain the services of an operating system.
7. What are system calls? Explain how a system call is handled and the three methods of passing parameters.
8. Explain the types of system calls with examples.
9. Explain the layered approach and the microkernel approach, with advantages and disadvantages.
10. What are virtual machines? Explain their benefits and implementation.
11. Explain special-purpose systems and computing environments.
12. Write short notes on mechanism and policy, system generation and system boot.
:::
