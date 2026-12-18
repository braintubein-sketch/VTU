---
code: 1BESC104E
subject: Essentials of Information Technology
scheme: VTU 2025 Scheme
module: 2
title: Operating Systems and Algorithms
syllabus: Operating systems: the history of operating systems, operating system architecture, coordinating the machine's activities, handling competition among processes, security. Algorithms: the concept of an algorithm, algorithm representation, algorithm discovery. (Text: J. Glenn Brookshear and Dennis Brylow, Computer Science: An Overview, 12th edition: Chapter 3, Chapter 5 (5.1 to 5.3))
---

# 2.1 Operating Systems: Introduction

An **operating system (OS)** is the **software that controls the overall operation of a computer**. It provides the means by which a user can **store and retrieve files**, the **interface** by which a user requests the execution of programs, and the **environment** necessary to execute them. It manages the hardware (CPU, memory, storage, devices) and shares it among programs and users.

Examples: **Windows**, **macOS**, **Linux** (Ubuntu, Fedora), **UNIX**; for mobile devices **Android** and **iOS**; and real-time/embedded OSs in cars, appliances and routers.

# 2.2 The History of Operating Systems

- **Early computers (1940s to 1950s):** no OS; each program was run individually. A programmer reserved the machine, mounted tapes, loaded the program by hand and set switches: wasteful set-up time.
- **Batch processing:** programs (jobs) with their data and instructions in a **job control language (JCL)** were collected into **batches** and executed one after another without user interaction. Jobs waited in a **job queue** (first-in, first-out, often with priorities), managed by the OS. Users could not interact with their running jobs.
- **Interactive processing:** the OS allowed a user to interact with a running program through a **terminal** (workstation), receiving responses quickly enough (**real-time processing**).
- **Time-sharing and multiprogramming:** to serve many users at once, the OS divides time into short intervals (**time slices**) and switches the CPU rapidly among programs, so that each user seems to have the machine to himself or herself. **Multiprogramming** keeps several programs in memory, switching among them. Time-sharing also improves the efficiency of single-user machines (running several applications at once: **multitasking**).
- **Multiprocessor and distributed systems:** OSs now coordinate **multiple processors (multi-core CPUs)** with **load balancing** (dynamically allocating tasks to processors) and **scaling** (dividing a task into subtasks), and computers connected over networks.
- **Embedded and mobile systems:** specialised OSs for devices with limited power and memory (smartphones, PDAs, cameras, cars), such as Android, iOS, VxWorks and Windows CE.

## 2.2.1 Types of operating systems

| Type | Description | Examples |
|---|---|---|
| Batch OS | Executes jobs in batches without user interaction | Early IBM mainframe systems |
| Time-sharing (multi-user) OS | Many users share the CPU through time slices | UNIX servers, Linux |
| Real-time OS (RTOS) | Guarantees responses within strict time limits (hard or soft real time) | Air-bag controllers, industrial robots, FreeRTOS, VxWorks |
| Network OS | Manages shared files, printers and users across a network | Windows Server, Linux servers |
| Distributed OS | Makes many networked computers appear as one system | Cluster and cloud systems |
| Desktop OS | Single-user, multitasking, GUI | Windows, macOS, Linux desktops |
| Mobile and embedded OS | Optimised for limited power, memory and touch input | Android, iOS, embedded Linux |

**Functions of an operating system (summary):** **process management** (creating, scheduling and terminating processes), **memory management**, **file management**, **device (I/O) management**, **security and protection**, **user interface**, networking, and error detection and accounting.

# 2.3 Operating System Architecture

## 2.3.1 A software survey

Software is divided into two broad categories:

:::fig Classification of software
type: layers
labelw: 110
Application software | programs for specific tasks: word processors, spreadsheets, browsers, games, accounting, payroll | cream
System software | performs tasks common to computer systems in general | blue
Operating system | user interface (shell) and kernel | green
Utility software | extends the OS: disk formatting, compression, backup, antivirus, network software | lav
:::

The distinction between application, utility and OS software is not always sharp (for example web browsers and media players are often bundled with an OS).

## 2.3.2 Components of an operating system

**User interface (shell):** the part of the OS that **communicates with the user**. Older shells used **text commands**; modern ones use a **graphical user interface (GUI)** with windows, icons, menus and a pointing device (WIMP), or touch gestures. The **window manager** allocates screen space (windows) to applications. The shell acts as an interface between the user and the heart of the OS, the kernel.

**Kernel:** the internal part of the OS that performs the basic functions:

- **File manager:** coordinates the use of mass storage. It keeps a record of all files, their location, the users allowed to access them and free space. Files are grouped into **directories (folders)**, which may contain subdirectories, forming a hierarchy. A **directory path** (for example Documents/VTU/notes.pdf) names a file's location. Programs ask the file manager to open a file, which then provides a **file descriptor** for access.
- **Device drivers:** software units that **communicate with the controllers** of peripheral devices (printers, disks, displays), translating general requests into the detailed steps for that device. New devices are added by installing their drivers.
- **Memory manager:** coordinates the use of **main memory**: decides which programs occupy which areas, protects them from each other, and frees memory when programs end. With **virtual memory**, programs can be larger than the physical memory: memory is divided into **pages** (a few KB each), and pages not in use are kept on mass storage and swapped in when needed (**paging**). This gives the illusion of a large memory.
- **Scheduler:** decides which activities (processes) are to be considered for execution, maintaining a record (the process table).
- **Dispatcher:** controls the allocation of **time slices** to the processes in the process table.

:::note Example 1 (virtual memory pages)
A computer provides a virtual address space of 4 GB using pages of 4 KB. How many pages are there?
4 GB/4 KB = 2^{32}/2^{12} = 2^{20} = **1 048 576 pages**. The memory manager keeps a table recording where each page is (in main memory or on disk).
:::

## 2.3.3 Getting it started: booting

Main memory is volatile, so when a computer is switched on the OS is not in it. A small program called the **bootstrap (boot loader)** is stored permanently in **read-only memory (ROM)** (or flash firmware). The CPU's program counter starts at a predetermined address in ROM, so the bootstrap runs first: it **transfers the OS from mass storage into main memory** and jumps to it. This process is called **booting**. Modern PCs use firmware such as **BIOS** or **UEFI**, which also tests the hardware (power-on self-test) and loads drivers before booting the OS.

# 2.4 Coordinating the Machine's Activities

## 2.4.1 The concept of a process

A **program** is a static set of instructions. A **process** is the **activity of executing a program**: it includes the program, the current position in it (the program counter) and the values in registers and memory (the **process state**). Several processes may run the same program (for example two users using the same editor).

## 2.4.2 Process administration

- The **scheduler** maintains a **process table** in main memory. For each process it records the memory area assigned, its **priority**, and whether it is **ready** (able to continue) or **waiting** (for example for input or for a disk transfer). New processes are added and finished ones removed.
- The **dispatcher** ensures that the ready processes actually run. It divides time into short **time slices** (quanta, typically milliseconds) and gives the CPU to each process in turn: this is **multiprogramming** (time-sharing).
- At the end of a time slice, a timer causes an **interrupt**. The CPU then saves the current process's state and starts the **interrupt handler** (part of the dispatcher), which selects the next ready process, restores its state and continues it. This **process switch (context switch)** is very fast.
- If a process must wait (for a disk), it gives up the rest of its time slice, so the CPU is never idle while a ready process exists. This is how a single CPU appears to run many programs simultaneously.

:::note Example 2 (round-robin time slicing)
Three ready processes need P1 = 120 ms, P2 = 50 ms and P3 = 80 ms of CPU time. The dispatcher uses time slices of 50 ms in the order P1, P2, P3. When does each finish?
0 to 50: P1 (70 left); 50 to 100: P2 (finished at **100 ms**); 100 to 150: P3 (30 left); 150 to 200: P1 (20 left); 200 to 230: P3 (finished at **230 ms**); 230 to 250: P1 (finished at **250 ms**).
:::

:::fig Life cycle (states) of a process
type: flow
New | process created and entered in the process table | grey
Ready | waiting for the CPU (time slice) | blue
Running | executing in its time slice | green
Waiting (blocked) | waiting for I/O or an event; returns to ready when it occurs | cream
Terminated | finished; removed from the process table | pink
:::

A running process returns to the **ready** state when its time slice ends (interrupt), goes to **waiting** when it requests I/O, and returns to ready when the I/O is complete.

# 2.5 Handling Competition Among Processes

The OS must allocate the computer's **resources** (CPU, memory, files, printers, devices) among competing processes without errors.

## 2.5.1 Semaphores and mutual exclusion

Suppose two processes both want to use the printer. If each checks a **flag** ("printer free?") and then sets it, both might check before either sets it, and both would print at once. The solution is to make **test-and-set** a single indivisible operation, for example by **disabling interrupts** during the test and set, or by a special **test-and-set machine instruction**.

A properly implemented flag that controls access to a resource is called a **semaphore** (after the railway signal that controls a section of track). A sequence of instructions that should be executed by only one process at a time is a **critical region**, and the requirement that only one process at a time can be in it is **mutual exclusion**. A process enters a critical region only after obtaining the semaphore and releases it on leaving.

## 2.5.2 Deadlock

**Deadlock** is a condition in which **two or more processes are blocked from progressing because each is waiting for a resource that is allocated to another**. For example, process A has the printer and wants the disk, while process B has the disk and wants the printer: neither can continue. (A traffic gridlock at a junction is a similar situation.)

Deadlock can occur only if **all three conditions** hold:

1. There is **competition for non-shareable resources**.
2. The resources are **requested on a partial basis**: a process holding some resources requests more later.
3. Once a resource is allocated, it **cannot be forcibly retrieved**.

**Handling deadlock:**

- **Deadlock detection and correction:** detect it and remove some processes (killing them) so that their resources are freed.
- **Deadlock avoidance:** design the system so that at least one condition can never hold. For example, require each process to **request all its resources at once** (removing condition 2), or make a non-shareable resource **appear shareable** by **spooling**: output for the printer is stored on disk and printed later by the OS, so each process seems to have its own printer (removing condition 1).

:::note Example 3 (avoiding deadlock by ordering resources)
Process A needs the printer and then the disk; process B needs the disk and then the printer. Show how deadlock can occur and how it can be avoided.
If A gets the printer and B gets the disk at the same moment, A waits for the disk and B waits for the printer: **deadlock** (all three conditions hold). If the OS requires every process to **request resources in a fixed order** (say, disk before printer), B and A both ask for the disk first; whoever gets it can also get the printer, and the other simply waits until both are released. No circular wait can form, so **deadlock is avoided**.
:::

# 2.6 Security

The OS is responsible for the security of the computer system: protecting it and its data from **attacks from outside** and **attacks from within**.

**Attacks from outside:**

- **User accounts and login:** each user has an account with a user name and **password**; the OS checks them at **login** and gives each user access only to their own files and permitted resources. Biometric (fingerprint, face) and two-factor authentication add strength.
- The **administrator (super user, root)** has special privileges to create accounts, change permissions and install software; if an attacker gains these privileges, the whole system is compromised.
- **Auditing software** records and analyses activity (for example repeated failed logins, unusual access times) to detect intruders. **Sniffing software** (which records keystrokes and passwords) and poorly chosen passwords are major threats.

**Attacks from within:**

- Once a process is running, the OS must prevent it from accessing memory or devices beyond its rights. CPUs therefore have **privilege levels**: in **privileged mode (kernel mode)** all instructions are allowed; in **non-privileged (user) mode** certain instructions, called **privileged instructions** (such as changing memory limits, accessing device controllers, or changing the privilege mode), are not allowed. User programs run in non-privileged mode and must ask the OS to perform such operations.
- **Memory protection:** special registers hold the limits of each process's memory area, and the CPU checks every memory reference against them.

# 2.7 Algorithms

## 2.7.1 The concept of an algorithm

An **algorithm** is an **ordered set of unambiguous, executable steps that defines a terminating process** (Brookshear). Informally, it is a step-by-step procedure for solving a problem or accomplishing a task.

- **Ordered set:** the steps have a well-defined order of execution (one after another, or in parallel threads in a well-defined structure).
- **Unambiguous:** each step must be clear enough that the machine (or person) knows exactly what to do; no creativity or interpretation is needed.
- **Executable (effective):** each step must be possible to carry out (for example "list all positive integers" is not executable).
- **Terminating process:** executing the algorithm must lead to an end (non-terminating processes such as monitoring a patient's heart are studied separately).

**Characteristics of a good algorithm** (as often listed by D. E. Knuth): **input** (zero or more well-defined inputs), **output** (at least one result), **definiteness** (each step precisely defined), **finiteness** (terminates after a finite number of steps) and **effectiveness** (each step basic enough to be carried out exactly and in finite time).

**Algorithms versus programs:** an algorithm is **abstract**: a program is a **representation** of an algorithm in a particular language, and a process is the activity of executing it. The same algorithm can be represented in many ways (English, pseudocode, flowchart, Python, C).

**Euclid's algorithm** (about 300 BC) for the greatest common divisor is one of the oldest algorithms:

1. Assign M and N the values of the larger and smaller of the two positive integers.
2. Divide M by N and call the remainder R.
3. If R is not 0, assign M the value of N, assign N the value of R, and return to step 2; otherwise, the GCD is the value currently assigned to N.

:::note Example 4 (tracing Euclid's algorithm)
Find the GCD of 98 and 56.
M = 98, N = 56: 98 = 1 × 56 + 42 (R = 42). M = 56, N = 42: 56 = 1 × 42 + 14 (R = 14). M = 42, N = 14: 42 = 3 × 14 + 0 (R = 0). **GCD = 14**.
:::

## 2.7.2 Algorithm representation

**Primitives:** representing an algorithm requires a well-defined set of building blocks, called **primitives**, each with a precise **syntax** (its symbolic form) and **semantics** (its meaning). A collection of primitives with rules for combining them forms a **programming language**.

**Pseudocode** is a **notational system in which ideas can be expressed informally during the algorithm development process**, without worrying about the exact syntax of a programming language. Common pseudocode structures:

- **Assignment:** `name ← expression` (for example `Total ← Price + Tax`).
- **Selection:** `if (condition) then (activity) else (activity)`.
- **Repetition:** `while (condition) do (activity)`.
- **Indentation** shows which statements belong inside a structure.
- **Procedures (functions):** a named unit that can be used (called) elsewhere, with **parameters**: `def Greetings(): ...` and `Greetings()`.

Example in pseudocode (finding the largest value in a list):

```
def FindLargest(List):
    Largest ← first entry in List
    for each Value in List:
        if (Value > Largest):
            Largest ← Value
    return Largest
```

**Loop (iterative) structures** have three parts: **initialise** (set the starting values), **test** (check the termination condition) and **modify** (change something so that the loop eventually ends). A **while** loop tests before each repetition (pre-test loop); a **repeat-until** loop tests after (post-test loop). Forgetting the modify step gives an endless loop.

:::note Example 5 (average of marks)
Write pseudocode to find the average of N marks entered one by one.
```
def Average(N):
    Sum ← 0
    Count ← 0
    while (Count < N):
        get Mark
        Sum ← Sum + Mark
        Count ← Count + 1
    return Sum / N
```
Trace for N = 3 with marks 70, 85, 60: Sum becomes 70, 155, 215; Count becomes 1, 2, 3; the loop stops and returns 215/3 = **71.67**.
:::

:::note Example 6 (checking a prime number)
Write pseudocode to decide whether a positive integer n (≥ 2) is prime.
```
def IsPrime(n):
    d ← 2
    while (d × d ≤ n):
        if (n mod d = 0):
            return false
        d ← d + 1
    return true
```
For n = 29: d = 2, 3, 4, 5 (5 × 5 = 25 ≤ 29) give no divisor; d = 6 gives 36 > 29, so the loop stops: **29 is prime**. Testing only up to √n makes the algorithm much faster.
:::

:::note Example 7 (sequential search)
Write pseudocode to search a list for a target value.
```
def Search(List, Target):
    for each Entry in List:
        if (Entry = Target):
            return "found"
    return "not found"
```
In the worst case all n entries are examined; on average about n/2 for a successful search.
:::

**Flowcharts** represent algorithms graphically: **ovals** for start and end, **rectangles** for processing steps (assignments), **diamonds** for decisions (yes/no branches), **parallelograms** for input and output, and **arrows** for the flow of control. They are easy to understand for small algorithms but become cumbersome for large ones, so pseudocode is preferred for complex designs.

:::fig Flowchart of the largest-value algorithm
type: steps
cols: 3
Start | oval | grey
Input list; set Largest to first entry | parallelogram and rectangle | blue
More entries? | diamond: if no, go to output | cream
Next Value > Largest? | diamond: if yes, set Largest to Value | pink
Repeat | arrow back to "More entries?" | green
Output Largest; End | parallelogram and oval | lav
:::

## 2.7.3 Algorithm discovery

Developing an algorithm is a **problem-solving** task. The mathematician **G. Polya** (1945) described four phases of problem solving, which apply to algorithm development:

1. **Understand the problem:** what is given, what is required, what are the constraints?
2. **Devise a plan** for solving it (find an algorithm).
3. **Carry out the plan** (express the algorithm and use it).
4. **Evaluate the solution** for accuracy and for its potential as a tool for other problems (look back).

These phases are not always followed in strict order; often understanding grows while trying to solve the problem.

**Getting a foot in the door (strategies for discovering an algorithm):**

- **Work the problem backwards** from the desired output.
- **Solve a simpler (related) problem** first, or a special case, then generalise.
- **Stepwise refinement (top-down methodology):** break the problem into a few sub-problems, then break each into smaller ones until each is simple enough to solve directly. This also helps teams work in parallel. The reverse, **bottom-up methodology**, starts from specific small solutions and combines them.
- **Look for a related problem** that has already been solved and adapt its solution; try examples and look for patterns.

:::note Example 8 (the ages puzzle: solving by organising the data)
Person A asks B the ages of B's three children. B says the **product** of their ages is 36. A asks for another clue; B says the **sum** of their ages equals the house number next door. A looks, then says this is still not enough; B adds "the **oldest** child likes cricket". A then knows the ages. What are they?
List all triples with product 36 and their sums: (1,1,36) 38, (1,2,18) 21, (1,3,12) 16, (1,4,9) 14, (1,6,6) 13, (2,2,9) 13, (2,3,6) 11, (3,3,4) 10.
Since the sum alone was not enough, the sum must be **13**, which has two triples: (1,6,6) and (2,2,9). There is a single "oldest" child only in (2,2,9), so the ages are **2, 2 and 9**. The key step was simply **listing all possibilities systematically**: a common way to get a foot in the door.
:::

## 2.7.4 Practice problems (with answers)

:::panel
1. Find the GCD of 252 and 105 using Euclid's algorithm. Answer: 252 = 2 × 105 + 42; 105 = 2 × 42 + 21; 42 = 2 × 21 + 0; GCD = 21.
2. Name the three conditions necessary for deadlock. Answer: non-shareable resources, partial requests, no forcible retrieval.
3. What is the role of the bootstrap? Answer: it loads the OS from mass storage into main memory at start-up.
4. With 20 ms time slices, how many slices does a process needing 130 ms use? Answer: 7 (six full slices and one partial).
5. Is "Make a list of all prime numbers" an algorithm? Answer: no; it never terminates.
:::

# Quick Revision

:::panel
- OS: controls the overall operation of the computer; file storage and retrieval, user interface, environment for running programs.
- History: no OS → batch processing (job queue, JCL) → interactive and real-time → time-sharing and multiprogramming → multiprocessor (load balancing, scaling) → embedded and mobile OSs.
- Software: application vs system (OS + utility software).
- OS components: shell (text or GUI, window manager) and kernel: file manager (directories, paths), device drivers, memory manager (paging, virtual memory), scheduler, dispatcher.
- Booting: bootstrap in ROM/firmware loads the OS into memory.
- Process: the activity of executing a program; process table; ready/waiting; time slices; interrupt; context switch.
- Competition: semaphores, test-and-set, critical region, mutual exclusion. Deadlock: non-shareable resources + partial requests + no forcible retrieval; detection or avoidance (request all at once, spooling).
- Security: accounts, passwords, administrator, auditing; privileged mode, privileged instructions, memory limits.
- Algorithm: ordered set of unambiguous, executable steps defining a terminating process; abstract (program = representation).
- Representation: primitives (syntax, semantics), pseudocode (assignment, if-else, while, procedures), flowcharts.
- Discovery: Polya's four phases; work backwards, simpler problem, stepwise refinement (top-down), bottom-up, related problems.
:::

# 2.8 Important Exam Questions

:::panel
1. Explain the history of operating systems: batch processing, interactive processing, time-sharing and multiprocessor systems.
2. Classify software. Explain the components of an operating system: shell and kernel.
3. Explain the file manager, device drivers, memory manager (virtual memory) and the scheduler and dispatcher.
4. What is booting? Explain the role of the bootstrap.
5. Distinguish a program and a process. Explain process administration with time slices and interrupts.
6. Explain semaphores, critical regions and mutual exclusion.
7. What is deadlock? State the conditions for deadlock and the methods to handle it.
8. Explain how the operating system handles security against attacks from outside and from within.
9. Define an algorithm and explain each part of the definition. Write Euclid's algorithm.
10. Explain algorithm representation using primitives, pseudocode and flowcharts.
11. Explain Polya's problem-solving phases and the strategies for algorithm discovery.
:::
