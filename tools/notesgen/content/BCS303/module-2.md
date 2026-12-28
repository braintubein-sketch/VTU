---
code: BCS303
subject: Operating Systems
scheme: VTU 2022 Scheme
module: 2
title: Process Management, Threads and CPU Scheduling
syllabus: Process Management: Process concept; Process scheduling; Operations on processes; Inter process communication. Multi-threaded Programming: Overview; Multithreading models; Thread Libraries; Threading issues. Process Scheduling: Basic concepts; Scheduling Criteria; Scheduling Algorithms; Thread scheduling; Multiple-processor scheduling. (Text book 1: Silberschatz, Galvin, Gagne, Operating System Principles, 8th edition: 3.1 to 3.4, 4.1 to 4.4, 5.1 to 5.5)
---

# 2.1 Process Concept

A **process** is a **program in execution**. The terms job and process are used almost interchangeably.

A process is more than the program code. In memory it has these parts:

- **Text section:** the program code.
- **Program counter and registers:** the current activity.
- **Data section:** global variables.
- **Heap:** memory allocated dynamically during run time.
- **Stack:** temporary data such as function parameters, return addresses and local variables.

:::fig A process in memory
type: draw
size: 460 127
poly 90 99 210 99 210 121 90 121 thin fill=pink
text 150 107.3 "stack" center size=7.4
poly 90 69 210 69 210 99 90 99 thin fill=white
poly 90 47 210 47 210 69 90 69 thin fill=blue
text 150 55.3 "heap" center size=7.4
poly 90 27 210 27 210 47 90 47 thin fill=cream
text 150 34.3 "data (global variables)" center size=7.4
poly 90 7 210 7 210 27 90 27 thin fill=green
text 150 14.3 "text (program code)" center size=7.4
arrow 150 98 150 87 navy
arrow 150 69 150 80 navy
text 84 114.4 "max" right size=7
text 84 8.4 "0" right size=7
line 211 110 226 110 thin
text 230 107.4 "function parameters, return addresses, local variables" left size=7
line 211 58 226 58 thin
text 230 55.4 "memory allocated at run time" left size=7
line 211 37 226 37 thin
text 230 34.4 "global variables" left size=7
line 211 17 226 17 thin
text 230 14.4 "the program instructions" left size=7
:::

| Program | Process |
|---|---|
| **Passive** entity: a file on the disk (executable file) | **Active** entity with a program counter and a set of resources |
| Stays until it is deleted | Has a limited life: it is created and it ends |
| One program | May give several processes, for example several copies of a web browser. The text sections are the same, but the data, heap and stack differ |

## 2.1.1 Process states

As a process executes, it changes its **state**:

- **New:** the process is being created.
- **Running:** instructions are being executed.
- **Waiting:** the process is waiting for some event, such as the completion of an I/O operation or a signal.
- **Ready:** the process is waiting to be assigned to a processor.
- **Terminated:** the process has finished execution.

:::fig Diagram of process states
type: draw
size: 460 129
ellipse 60 113 32 10 thin fill=green
text 60 110.4 "new" center bold size=7.4
ellipse 160 75 35 10 thin fill=blue
text 160 72.4 "ready" center bold size=7.4
ellipse 310 75 37 10 thin fill=pink
text 310 72.4 "running" center bold size=7.4
ellipse 410 113 39 10 thin fill=grey
text 410 110.4 "terminated" center bold size=7.4
ellipse 235 17 36 10 thin fill=cream
text 235 14.4 "waiting" center bold size=7.4
arrow 83 104 136 84 navy
text 118 100.4 "admitted" left size=6.8
arrow 336 84 385 103 navy
text 352 100.4 "exit" right size=6.8
pline 300 85 300 101 170 101 navy
arrow 170 101 170 85.5 navy
text 235 104.4 "interrupt" center size=6.8
arrow 195 75 272 75 navy
text 234 65.4 "scheduler dispatch" center size=6.6
arrow 300 65 262 24 navy
text 330 42.6 "I/O or event wait" center size=6.8
arrow 208 24 170 65 navy
text 142 46.9 "I/O or event" center size=6.8
text 142 38.3 "completion" center size=6.8
:::

Only **one process can be running on a processor** at any instant. Many processes may be ready and waiting.

:::note Example 1 (states of a process)
Name the change of state. (a) The time slice of the running process ends. (b) A process calls `read()` for a disk block. (c) The disk block has arrived. (d) The scheduler picks a process.
(a) Running → ready. (b) Running → waiting. (c) Waiting → **ready** (not running: it must first be picked by the scheduler). (d) Ready → running.
:::

## 2.1.2 Process control block (PCB)

Each process is represented in the OS by a **process control block**, also called a **task control block**. It holds:

- **Process state:** new, ready, running, waiting, terminated.
- **Process number (pid).**
- **Program counter:** the address of the next instruction.
- **CPU registers:** accumulators, index registers, stack pointers, general-purpose registers, condition codes. They must be saved when an interrupt occurs.
- **CPU-scheduling information:** priority, pointers to scheduling queues.
- **Memory-management information:** base and limit registers, page tables or segment tables.
- **Accounting information:** CPU time used, time limits, process numbers.
- **I/O status information:** I/O devices allocated to the process, list of open files.

:::fig Process control block (PCB)
type: draw
size: 460 146
poly 75 121 225 121 225 140 75 140 thin fill=pink
text 150 127.8 "process state" center size=7.4
poly 75 102 225 102 225 121 75 121 thin fill=blue
text 150 108.8 "process number (pid)" center size=7.4
poly 75 83 225 83 225 102 75 102 thin fill=cream
text 150 89.8 "program counter" center size=7.4
poly 75 64 225 64 225 83 75 83 thin fill=green
text 150 70.8 "CPU registers" center size=7.4
poly 75 45 225 45 225 64 75 64 thin fill=grey
text 150 51.8 "memory limits" center size=7.4
poly 75 26 225 26 225 45 75 45 thin fill=white
text 150 32.8 "list of open files" center size=7.4
poly 75 7 225 7 225 26 75 26 thin fill=white
text 150 13.8 "accounting, scheduling information" center size=7.4
text 330 75.6 "one PCB for" center size=7.4
text 330 67 "each process" center size=7.4
arrow 292 74 232 74 navy
:::

The PCB is the store for any information that varies from process to process.

# 2.2 Process Scheduling

The objective of multiprogramming is to have **some process running at all times**. The objective of time sharing is to switch the CPU so often that users can interact with each program. The **process scheduler** selects an available process for execution on the CPU.

## 2.2.1 Scheduling queues

- **Job queue:** all processes in the system. Processes are put here when they enter the system.
- **Ready queue:** processes that are in main memory, ready and waiting to execute. It is generally a **linked list**: the header has pointers to the first and the last PCB, and each PCB points to the next one.
- **Device queue:** processes waiting for a particular I/O device. Each device has its own queue.

:::fig The ready queue and two device queues
type: draw
size: 460 133
poly 24 101 108 101 108 127 24 127 thin fill=cream
text 66 117.4 "ready queue" center bold size=7
text 66 105.4 "head | tail" center size=6.4
poly 143 102 201 102 201 126 143 126 thin fill=blue
text 172 111.4 "PCB 7" center bold size=7.2
arrow 109 119 143 119 navy
poly 235 102 293 102 293 126 235 126 thin fill=blue
text 264 111.4 "PCB 2" center bold size=7.2
arrow 201 119 235 119 navy
poly 327 102 385 102 385 126 327 126 thin fill=blue
text 356 111.4 "PCB 5" center bold size=7.2
arrow 293 119 327 119 navy
line 385 119 397 119 navy
line 397 123 397 115 navy
line 400 121 400 117 navy
pline 66 101 66 95 356 95 thin
arrow 356 95 356 101.5 thin
poly 24 57 108 57 108 83 24 83 thin fill=cream
text 66 73.4 "disk unit 0" center bold size=7
text 66 61.4 "head | tail" center size=6.4
poly 143 58 201 58 201 82 143 82 thin fill=blue
text 172 67.4 "PCB 3" center bold size=7.2
arrow 109 75 143 75 navy
poly 235 58 293 58 293 82 235 82 thin fill=blue
text 264 67.4 "PCB 14" center bold size=7.2
arrow 201 75 235 75 navy
poly 327 58 385 58 385 82 327 82 thin fill=blue
text 356 67.4 "PCB 6" center bold size=7.2
arrow 293 75 327 75 navy
line 385 75 397 75 navy
line 397 79 397 71 navy
line 400 77 400 73 navy
pline 66 57 66 51 356 51 thin
arrow 356 51 356 57.5 thin
poly 24 13 108 13 108 39 24 39 thin fill=cream
text 66 29.4 "terminal unit 0" center bold size=7
text 66 17.4 "head | tail" center size=6.4
poly 143 14 201 14 201 38 143 38 thin fill=blue
text 172 23.4 "PCB 4" center bold size=7.2
arrow 109 31 143 31 navy
line 201 31 213 31 navy
line 213 35 213 27 navy
line 216 33 216 29 navy
pline 66 13 66 7 172 7 thin
arrow 172 7 172 13.5 thin
:::

A new process is first put in the ready queue. It waits there until it is selected (**dispatched**). While it is running, one of several events could occur:

- it issues an I/O request and is placed in an I/O queue;
- it creates a new child process and waits for the child to end;
- it is removed forcibly from the CPU by an interrupt (time slice expired) and is put back in the ready queue.

## 2.2.2 Schedulers

| Point | Long-term scheduler (job scheduler) | Short-term scheduler (CPU scheduler) | Medium-term scheduler |
|---|---|---|---|
| Work | Selects processes from the job pool on the disk and loads them into memory | Selects a ready process and allocates the CPU to it | Removes processes from memory (**swapping out**) and brings them back later |
| How often | Seldom (seconds or minutes) | Very often (at least once every 100 ms) | In between |
| Speed | May be slow | Must be very fast | Medium |
| Controls | The **degree of multiprogramming** (number of processes in memory) | The use of the CPU | Reduces the degree of multiprogramming |
| Time-sharing systems | Often absent | Always present | Used in some systems |

:::note Example 2 (why the short-term scheduler must be fast)
The scheduler takes 10 ms to decide to execute a process for 100 ms. How much of the CPU is wasted?
10/(100 + 10) = 0.0909, so about **9%** of the CPU time is used just for scheduling the work.
:::

An **I/O-bound process** spends more time doing I/O than computing. A **CPU-bound process** spends more time computing. The long-term scheduler should select a **good mix** of both. If all processes are I/O bound, the ready queue is almost always empty. If all are CPU bound, the devices are not used.

:::fig Medium-term scheduling added to the queueing diagram
type: draw
size: 460 115
poly 85 50 155 50 155 70 85 70 thin fill=blue
text 120 57.5 "ready queue" center bold size=7
circle 250 60 15 thin fill=pink
text 250 57.4 "CPU" center bold size=7.4
poly 155 11 245 11 245 29 155 29 thin fill=cream
text 200 17.6 "I/O waiting queues" center bold size=6.8
circle 110 20 13 thin fill=grey
text 110 17.4 "I/O" center size=7
poly 125 91 275 91 275 109 125 109 thin fill=green
text 200 97.9 "partly executed swapped-out processes" center bold size=5.8
arrow 30 60 84 60 navy
text 54 64.4 "new" center size=6.6
arrow 156 60 234 60 navy
arrow 266 60 330 60 navy
text 334 57.4 "end" left size=7
pline 292 60 292 20 navy
arrow 292 20 246 20 navy
arrow 154 20 124 20 navy
pline 97 20 66 20 navy
arrow 66 20 66 59.5 navy
pline 306 60 306 100 navy
arrow 306 100 276 100 navy
text 311 79.4 "swap out" left italic size=6.8
pline 124 100 76 100 navy
arrow 76 100 76 61 navy
text 70 79.4 "swap in" right italic size=6.8
:::

## 2.2.3 Context switch

When the CPU switches to another process, the system must **save the state (context) of the old process** in its PCB and **load the saved state of the new process**. This task is a **context switch**.

- Context-switch time is **pure overhead**: the system does no useful work while switching.
- The speed depends on the memory speed, the number of registers and special instructions. Typical speeds are a few milliseconds or less.
- Some processors have several sets of registers. Then a switch only changes the pointer to the current set.

:::fig CPU switch from process to process
type: draw
size: 460 171.4
text 85 159.4 "process P0" center bold size=7.4
text 230 159.4 "operating system" center bold size=7.4
text 375 159.4 "process P1" center bold size=7.4
poly 37 127 133 127 133 145 37 145 thin fill=blue
text 85 133.5 "executing" center size=7
poly 37 7 133 7 133 25 37 25 thin fill=blue
text 85 13.5 "executing" center size=7
poly 327 59 423 59 423 93 327 93 thin fill=cream
text 375 73.5 "executing" center size=7
poly 165 115 295 115 295 129 165 129 thin fill=pink
text 230 119.6 "save state into PCB 0" center size=6.6
poly 165 97 295 97 295 111 165 111 thin fill=pink
text 230 101.6 "reload state from PCB 1" center size=6.6
poly 165 41 295 41 295 55 165 55 thin fill=pink
text 230 45.6 "save state into PCB 1" center size=6.6
poly 165 23 295 23 295 37 165 37 thin fill=pink
text 230 27.6 "reload state from PCB 0" center size=6.6
arrow 134 134 164 124 navy
text 150 137.4 "interrupt" left italic size=6.4
arrow 296 103 326 91 navy
arrow 326 61 296 49 navy
text 322 45.4 "interrupt" left italic size=6.4
arrow 164 29 134 19 navy
line 85 126 85 26 cons
text 80 73.4 "idle" right italic size=7
line 375 154 375 94 cons
line 375 58 375 8 cons
text 380 125.4 "idle" left italic size=7
text 380 23.4 "idle" left italic size=7
:::

# 2.3 Operations on Processes

## 2.3.1 Process creation

A process may create several new processes. The creating process is the **parent**, and the new processes are its **children**. They form a **tree** of processes. Each process is identified by a unique **process identifier (pid)**, an integer. The commands `ps -el` (UNIX) and the Task Manager (Windows) list the processes.

:::fig A tree of processes on a typical Solaris system
type: draw
size: 460 149
arrow 200 119 130 107.5 navy
arrow 230 119 230 107.5 navy
arrow 260 119 330 107.5 navy
arrow 112 83 70 69.5 navy
arrow 148 83 190 69.5 navy
arrow 190 45 190 31.5 navy
arrow 70 45 70 31.5 navy
poly 193 119 267 119 267 143 193 143 thin fill=pink
text 230 132.9 "sched" center size=6.8
text 230 124.3 "pid 0" center size=6.8
poly 93 83 167 83 167 107 93 107 thin fill=blue
text 130 96.9 "init" center size=6.8
text 130 88.3 "pid 1" center size=6.8
poly 193 83 267 83 267 107 193 107 thin fill=grey
text 230 96.9 "pageout" center size=6.8
text 230 88.3 "pid 2" center size=6.8
poly 293 83 367 83 367 107 293 107 thin fill=grey
text 330 96.9 "fsflush" center size=6.8
text 330 88.3 "pid 3" center size=6.8
poly 33 45 107 45 107 69 33 69 thin fill=blue
text 70 58.9 "inetd" center size=6.8
text 70 50.3 "pid 140" center size=6.8
poly 153 45 227 45 227 69 153 69 thin fill=blue
text 190 58.9 "login" center size=6.8
text 190 50.3 "pid 251" center size=6.8
poly 153 7 227 7 227 31 153 31 thin fill=green
text 190 20.9 "csh" center size=6.8
text 190 12.3 "pid 1400" center size=6.8
poly 33 7 107 7 107 31 33 31 thin fill=green
text 70 20.9 "telnet" center size=6.8
text 70 12.3 "pid 7776" center size=6.8
:::

**Resources:** a child may get its resources directly from the OS, or be limited to a subset of the parent's resources. This prevents a process from overloading the system by creating too many children.

**Execution:** there are two possibilities.

1. The parent continues to execute **concurrently** with its children.
2. The parent **waits** until some or all of its children have terminated.

**Address space:** there are two possibilities.

1. The child is a **duplicate** of the parent (same program and data).
2. The child has a **new program** loaded into it.

**In UNIX:**

- **`fork()`** creates a new process, a copy of the address space of the parent. Both processes continue at the instruction after the `fork()`. The return value is **0 in the child** and the **pid of the child in the parent**. A negative value means that the call failed.
- **`exec()`** loads a new program into the memory of the process and starts it. The old program is destroyed.
- **`wait()`** moves the parent off the ready queue until the child terminates.

:::fig Process creation with fork(), exec(), exit() and wait()
type: draw
size: 460 91
poly 22 35 98 35 98 57 22 57 thin fill=blue
text 60 43.3 "parent" center bold size=7.4
poly 121 35 179 35 179 57 121 57 thin fill=pink
text 150 43.3 "fork()" center bold size=7.4
poly 200 7 260 7 260 29 200 29 thin fill=cream
text 230 15.3 "exec()" center bold size=7.4
poly 290 7 350 7 350 29 290 29 thin fill=cream
text 320 15.3 "exit()" center bold size=7.4
poly 290 63 350 63 350 85 290 85 thin fill=blue
text 320 71.3 "wait()" center bold size=7.4
poly 380 63 450 63 450 85 380 85 thin fill=blue
text 415 71.6 "parent resumes" center size=6.6
arrow 98 46 120 46 navy
arrow 179 52 289 72 navy
text 226 69.4 "parent (pid > 0)" center size=6.8
arrow 172 34 199 23 navy
text 176 13.4 "child (0)" center size=6.8
arrow 260 18 289 18 navy
arrow 320 29.5 320 62 navy
text 326 43.4 "status" left italic size=6.6
arrow 350 74 379 74 navy
:::

```
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/wait.h>
int main(void)
{
    pid_t pid = fork();              /* create a child process */
    if (pid < 0) {                   /* an error occurred */
        perror("fork failed");
        exit(1);
    }
    else if (pid == 0) {             /* child process */
        printf("Child: pid %d, parent %d\n", getpid(), getppid());
        execlp("/bin/ls", "ls", "-l", NULL);
        perror("exec failed");       /* reached only if exec fails */
        exit(1);
    }
    else {                           /* parent process */
        int status;
        wait(&status);               /* wait for the child */
        printf("Parent %d: child %d complete\n", getpid(), pid);
    }
    return 0;
}
```

In Windows, `CreateProcess()` creates a child and **loads a named program** into it at once, so it needs more parameters. `WaitForSingleObject()` is equal to `wait()`.

:::note Example 3 (counting processes)
How many processes exist after a program executes `fork(); fork(); fork();`? How many are new?
Each `fork()` is executed by all the processes that exist, so the number doubles each time: 1 → 2 → 4 → 8. In general, n calls give **2^{n} processes**. Here there are **8 processes, 7 of them new**.
:::

:::note Example 4 (value of a variable after fork)
```
int value = 5;
int main(void)
{
    pid_t pid = fork();
    if (pid == 0) value += 15;                       /* child */
    else { wait(NULL); printf("%d\n", value); }      /* parent */
    return 0;
}
```
The program prints **5**. The child changes only its own copy of `value` to 20. The parent has a separate address space.
:::

## 2.3.2 Process termination

A process terminates when it executes its last statement and asks the OS to delete it with **`exit()`**. It may return a status value to its parent, which gets it by `wait()`. All the resources of the process (memory, open files, I/O buffers) are taken back by the OS.

A parent may terminate a child for these reasons:

- the child has **exceeded its usage** of some of its resources;
- the task given to the child is **no longer required**;
- the parent is exiting, and the OS does not allow a child to continue. Then all the children must also be terminated: this is **cascading termination**.

In UNIX, a child whose parent has ended is given the **`init`** process as its new parent. A process that has terminated but whose parent has not yet called `wait()` is a **zombie**.

# 2.4 Interprocess Communication (IPC)

A process is **independent** if it cannot affect or be affected by the other processes. It is **cooperating** if it can affect or be affected by them. Any process that shares data with others is a cooperating process.

**Reasons for process cooperation:**

1. **Information sharing:** several users may need the same piece of information, such as a shared file.
2. **Computation speedup:** a task is broken into subtasks that run in parallel. It needs several CPUs.
3. **Modularity:** the system functions are divided into separate processes or threads.
4. **Convenience:** a user may work on many tasks at the same time, such as editing, printing and compiling.

:::fig Communication models
type: draw
size: 460 133.6
poly 50 105.6 180 105.6 180 127.6 50 127.6 thin fill=blue
text 115 113.9 "process A" center size=7.4
poly 50 83.6 180 83.6 180 105.6 50 105.6 thin fill=cream
text 115 91.9 "process B" center size=7.4
poly 50 53.6 180 53.6 180 83.6 50 83.6 thin fill=white
poly 50 25.6 180 25.6 180 53.6 50 53.6 thin fill=pink
text 115 36.9 "kernel" center size=7.4
poly 145 42.6 171 42.6 171 54.6 145 54.6 thin fill=green
text 158 46.2 "M" center bold size=6.6
pline 51 116.6 28 116.6 28 46.6 navy
arrow 28 46.6 49 46.6 navy
text 23 81 "send 1" right size=6.4
pline 171 48.6 196 48.6 196 94.6 navy
arrow 196 94.6 181 94.6 navy
text 200 69 "2 receive" left size=6.4
text 115 7 "(a) message passing" center bold size=7.2
poly 280 105.6 410 105.6 410 127.6 280 127.6 thin fill=blue
text 345 113.9 "process A" center size=7.4
poly 280 83.6 410 83.6 410 105.6 280 105.6 thin fill=green
text 345 91.9 "shared memory" center size=7.4
poly 280 61.6 410 61.6 410 83.6 280 83.6 thin fill=cream
text 345 69.9 "process B" center size=7.4
poly 280 43.6 410 43.6 410 61.6 280 61.6 thin fill=white
poly 280 21.6 410 21.6 410 43.6 280 43.6 thin fill=pink
text 345 29.9 "kernel" center size=7.4
pline 411 119.6 430 119.6 430 97.6 navy
arrow 430 97.6 412 97.6 navy
text 434 107 "1" left size=6.6
pline 411 71.6 430 71.6 430 91.6 navy
arrow 430 91.6 412 91.6 navy
text 434 77 "2" left size=6.6
text 345 7 "(b) shared memory" center bold size=7.2
:::

| Point | Shared memory | Message passing |
|---|---|---|
| Method | A region of memory is shared; the processes read and write it | Messages are exchanged through the kernel |
| Speed | **Faster**: system calls are needed only to set up the region | Slower: every message needs system calls |
| Conflicts | The processes must take care not to write to the same location at the same time | No conflict to avoid |
| Best for | Large amounts of data | Small amounts of data; also between computers |

## 2.4.1 Shared-memory systems

The region is created in the address space of one process, and the others attach it to theirs. They must agree to remove the normal restriction that one process cannot access the memory of another.

**Producer-consumer problem.** A **producer** process produces information that is consumed by a **consumer** process. For example, a compiler produces assembly code that an assembler consumes. They share a **buffer** that the producer fills and the consumer empties.

- **Unbounded buffer:** no practical limit on the size. The consumer may have to wait, but the producer can always produce.
- **Bounded buffer:** fixed size. The consumer must wait if the buffer is empty, and the producer must wait if it is full.

The shared buffer is a **circular array** with two pointers: **in** points to the next free position, **out** to the first full position. The buffer is **empty when in == out** and **full when (in + 1) % BUFFER_SIZE == out**.

:::fig Bounded buffer as a circular array (Example 5)
type: draw
size: 460 93
poly 70 31.6 110 31.6 110 55.6 70 55.6 thin fill=blue
text 90 41.1 "item" center size=7
text 90 23 "0" center size=7
poly 110 31.6 150 31.6 150 55.6 110 55.6 thin fill=blue
text 130 41.1 "item" center size=7
text 130 23 "1" center size=7
poly 150 31.6 190 31.6 190 55.6 150 55.6 thin fill=white
text 170 23 "2" center size=7
poly 190 31.6 230 31.6 230 55.6 190 55.6 thin fill=white
text 210 23 "3" center size=7
poly 230 31.6 270 31.6 270 55.6 230 55.6 thin fill=white
text 250 23 "4" center size=7
poly 270 31.6 310 31.6 310 55.6 270 55.6 thin fill=blue
text 290 41.1 "item" center size=7
text 290 23 "5" center size=7
poly 310 31.6 350 31.6 350 55.6 310 55.6 thin fill=blue
text 330 41.1 "item" center size=7
text 330 23 "6" center size=7
poly 350 31.6 390 31.6 390 55.6 350 55.6 thin fill=blue
text 370 41.1 "item" center size=7
text 370 23 "7" center size=7
arrow 170 77.6 170 57.6 navy
text 170 81 "in = 2" center bold size=7.4
arrow 290 77.6 290 57.6 navy
text 290 81 "out = 5" center bold size=7.4
text 230 7 "full positions: 5, 6, 7, 0, 1" center italic size=7
:::

```
#define BUFFER_SIZE 10
typedef struct { int value; } item;
item buffer[BUFFER_SIZE];            /* shared */
int in = 0, out = 0;                 /* shared */

/* producer */                       /* consumer */
item nextProduced;                   item nextConsumed;
while (1) {                          while (1) {
  /* produce an item */                while (in == out)
  while ((in+1)%BUFFER_SIZE == out)      ;   /* buffer empty: wait */
    ;   /* buffer full: wait */        nextConsumed = buffer[out];
  buffer[in] = nextProduced;           out = (out+1) % BUFFER_SIZE;
  in = (in+1) % BUFFER_SIZE;           /* consume the item */
}                                    }
```

This scheme allows at most **BUFFER_SIZE − 1** items in the buffer at the same time.

:::note Example 5 (bounded buffer)
BUFFER_SIZE = 8, in = 2 and out = 5. How many items are in the buffer? How many more can be added?
Items = (in − out + 8) % 8 = (2 − 5 + 8) % 8 = **5**. At most 7 can be stored, so **2 more** can be added.
:::

## 2.4.2 Message-passing systems

There are two operations: **send(message)** and **receive(message)**. The size of a message may be fixed or variable. The processes need a **communication link**. It can be implemented in several ways.

**1. Naming**

| Direct communication | Indirect communication |
|---|---|
| Each process must name the other: `send(P, message)`, `receive(Q, message)` | Messages go through a **mailbox (port)**: `send(A, message)`, `receive(A, message)` |
| A link is established automatically between every pair | A link exists only if both processes share a mailbox |
| A link is associated with exactly two processes | A link may be associated with more than two processes |
| Exactly one link between each pair | A pair may share several links (mailboxes) |

In asymmetric direct addressing only the sender names the receiver: `send(P, message)`, `receive(id, message)`. If two processes try to receive from the same mailbox, the system may allow only one receiver at a time, or choose one arbitrarily. A mailbox may be owned by a process or by the OS.

**2. Synchronization.** Message passing may be **blocking (synchronous)** or **nonblocking (asynchronous)**.

- **Blocking send:** the sender is blocked until the message is received.
- **Nonblocking send:** the sender sends the message and goes on.
- **Blocking receive:** the receiver is blocked until a message is available.
- **Nonblocking receive:** the receiver gets either a valid message or a null.

When both send and receive are blocking, there is a **rendezvous** between the sender and the receiver.

**3. Buffering.** Messages wait in a temporary queue:

- **Zero capacity:** the queue has length 0. The sender must block until the recipient receives the message (no buffering).
- **Bounded capacity:** the queue has the finite length n. The sender blocks only if the queue is full.
- **Unbounded capacity:** the queue is of infinite length. The sender never blocks.

## 2.4.3 A named pipe (FIFO) between two programs

A **FIFO** is a special file through which two unrelated processes can communicate. The writer creates it with `mkfifo()`. `open()` blocks until the other end is also opened.

```
/* writer.c */                               /* reader.c */
#include <stdio.h>                           #include <stdio.h>
#include <string.h>                          #include <fcntl.h>
#include <fcntl.h>                           #include <unistd.h>
#include <unistd.h>                          int main(void)
#include <sys/stat.h>                        {
int main(void)                                   char buf[80];
{                                                int fd = open("myfifo", O_RDONLY);
    char *msg = "Hello from the writer";         read(fd, buf, sizeof buf);
    mkfifo("myfifo", 0666);                      printf("Received: %s\n", buf);
    int fd = open("myfifo", O_WRONLY);           close(fd);
    write(fd, msg, strlen(msg) + 1);             unlink("myfifo");
    close(fd);                                   return 0;
    return 0;                                }
}
```

# 2.5 Multithreaded Programming: Overview

A **thread** is a **basic unit of CPU utilization**. It has a **thread ID, a program counter, a register set and a stack**. It shares with the other threads of the same process the **code section, the data section and other OS resources**, such as open files and signals. A traditional (heavyweight) process has a single thread of control.

:::fig Single-threaded and multithreaded processes
type: draw
size: 460 137.6
poly 35 19.6 185 19.6 185 131.6 35 131.6 thin fill=cream
poly 215 19.6 425 19.6 425 131.6 215 131.6 thin fill=cream
poly 40 111.6 84 111.6 84 127.6 40 127.6 thin fill=green
text 62 117.1 "code" center size=7
poly 219 111.6 281 111.6 281 127.6 219 127.6 thin fill=green
text 250 117.1 "code" center size=7
poly 88 111.6 132 111.6 132 127.6 88 127.6 thin fill=green
text 110 117.1 "data" center size=7
poly 289 111.6 351 111.6 351 127.6 289 127.6 thin fill=green
text 320 117.1 "data" center size=7
poly 136 111.6 180 111.6 180 127.6 136 127.6 thin fill=green
text 158 117.1 "files" center size=7
poly 359 111.6 421 111.6 421 127.6 359 127.6 thin fill=green
text 390 117.1 "files" center size=7
poly 51 91.6 119 91.6 119 107.6 51 107.6 thin fill=blue
text 85 97.1 "registers" center size=7
poly 120 91.6 176 91.6 176 107.6 120 107.6 thin fill=blue
text 148 97.1 "stack" center size=7
pline 107.0 83.6 113.0 77.6 107.0 71.6 113.0 65.6 107.0 59.6 113.0 53.6 107.0 47.6 113.0 41.6 107.0 35.6 red thick
poly 219 92.6 281 92.6 281 106.6 219 106.6 thin fill=blue
text 250 97.2 "registers" center size=6.8
poly 219 76.6 281 76.6 281 90.6 219 90.6 thin fill=blue
text 250 81.2 "stack" center size=6.8
pline 247.0 71.6 253.0 67.1 247.0 62.6 253.0 58.1 247.0 53.6 253.0 49.1 247.0 44.6 253.0 40.1 247.0 35.6 red thick
poly 289 92.6 351 92.6 351 106.6 289 106.6 thin fill=blue
text 320 97.2 "registers" center size=6.8
poly 289 76.6 351 76.6 351 90.6 289 90.6 thin fill=blue
text 320 81.2 "stack" center size=6.8
pline 317.0 71.6 323.0 67.1 317.0 62.6 323.0 58.1 317.0 53.6 323.0 49.1 317.0 44.6 323.0 40.1 317.0 35.6 red thick
poly 359 92.6 421 92.6 421 106.6 359 106.6 thin fill=blue
text 390 97.2 "registers" center size=6.8
poly 359 76.6 421 76.6 421 90.6 359 90.6 thin fill=blue
text 390 81.2 "stack" center size=6.8
pline 387.0 71.6 393.0 67.1 387.0 62.6 393.0 58.1 387.0 53.6 393.0 49.1 387.0 44.6 393.0 40.1 387.0 35.6 red thick
text 110 23 "thread" center italic size=6.8
text 320 23 "three threads" center italic size=6.8
text 110 7 "(a) single-threaded process" center bold size=7.2
text 320 7 "(b) multithreaded process" center bold size=7.2
:::

**Motivation.** Many applications have several things to do at the same time. A web browser may have one thread to display images and another to get data from the network. A busy **web server** creates a new thread for each client request and goes on listening for more requests. Creating a process for each request would be slow and need more resources.

:::fig Architecture of a multithreaded server
type: draw
size: 460 84.6
poly 25 37.6 95 37.6 95 65.6 25 65.6 thin fill=cream
text 60 48.9 "client" center bold size=7.6
poly 180 33.6 260 33.6 260 69.6 180 69.6 thin fill=blue
text 220 48.9 "server" center bold size=7.6
poly 337 37.6 423 37.6 423 65.6 337 65.6 thin fill=pink
text 380 48.9 "thread" center bold size=7.6
arrow 95 51.6 179 51.6 navy
text 137 56 "(1) request" center size=6.8
arrow 260 51.6 336 51.6 navy
text 298 72.6 "(2) create a thread" center size=6.4
text 298 64 "to service the request" center size=6.4
pline 240 33.6 240 17.6 190 17.6 navy
arrow 190 17.6 190 32.6 navy
text 215 7 "(3) go on listening for more requests" center size=6.8
:::

**Benefits of multithreaded programming:**

1. **Responsiveness:** a program can continue to run even if part of it is blocked or doing a long operation.
2. **Resource sharing:** threads share the memory and the resources of their process by default.
3. **Economy:** it is cheaper to create and context-switch threads than processes. In Solaris, creating a process is about 30 times slower than creating a thread, and context switching is about 5 times slower.
4. **Scalability:** on a multiprocessor, threads may run in parallel on different processors. A single-threaded process can run on only one.

**Multicore programming.** On a single core, the execution of threads is only interleaved in time. On several cores, threads can run truly in parallel. Five areas are a challenge for programmers: **dividing activities, balance, data splitting, data dependency, testing and debugging**.

| Process | Thread |
|---|---|
| Heavyweight; has its own address space | Lightweight; shares the address space of its process |
| Slow to create, switch and terminate | Fast to create, switch and terminate |
| Communicates by IPC | Communicates directly through shared data |
| If one process is blocked, the others are not affected | A blocked thread may block all (many-to-one model) |

# 2.6 Multithreading Models

**User threads** are supported above the kernel and managed without kernel support. **Kernel threads** are supported and managed directly by the OS. A relationship must exist between them.

:::fig Multithreading models (u = user thread, k = kernel thread)
type: draw
size: 460 104.6
line 12 57.6 448 57.6 cons
text 12 61 "user" left italic size=6.2
text 12 48 "kernel" left italic size=6.2
circle 50 89.6 9 thin fill=blue
text 50 87 "u" center size=7
arrow 50 80.6 69.2 39.6 navy
circle 74 89.6 9 thin fill=blue
text 74 87 "u" center size=7
arrow 74 80.6 74 39.6 navy
circle 98 89.6 9 thin fill=blue
text 98 87 "u" center size=7
arrow 98 80.6 78.8 39.6 navy
circle 74 29.6 9 thin fill=pink
text 74 27 "k" center size=7
circle 150 89.6 9 thin fill=blue
text 150 87 "u" center size=7
arrow 150 80.6 150 39.6 navy
circle 150 29.6 9 thin fill=pink
text 150 27 "k" center size=7
circle 174 89.6 9 thin fill=blue
text 174 87 "u" center size=7
arrow 174 80.6 174 39.6 navy
circle 174 29.6 9 thin fill=pink
text 174 27 "k" center size=7
circle 198 89.6 9 thin fill=blue
text 198 87 "u" center size=7
arrow 198 80.6 198 39.6 navy
circle 198 29.6 9 thin fill=pink
text 198 27 "k" center size=7
circle 246 89.6 9 thin fill=blue
text 246 87 "u" center size=7
arrow 246 80.6 262.8 60.6 navy
circle 270 89.6 9 thin fill=blue
text 270 87 "u" center size=7
arrow 270 80.6 270 60.6 navy
circle 294 89.6 9 thin fill=blue
text 294 87 "u" center size=7
arrow 294 80.6 277.2 60.6 navy
arrow 266 55.6 260 39.6 navy
arrow 274 55.6 280 39.6 navy
circle 258 29.6 9 thin fill=pink
text 258 27 "k" center size=7
circle 282 29.6 9 thin fill=pink
text 282 27 "k" center size=7
circle 340 89.6 9 thin fill=blue
text 340 87 "u" center size=7
arrow 340 80.6 355.4 60.6 navy
circle 362 89.6 9 thin fill=blue
text 362 87 "u" center size=7
arrow 362 80.6 362 60.6 navy
circle 384 89.6 9 thin fill=blue
text 384 87 "u" center size=7
arrow 384 80.6 368.6 60.6 navy
arrow 358 55.6 352 39.6 navy
arrow 366 55.6 372 39.6 navy
circle 350 29.6 9 thin fill=pink
text 350 27 "k" center size=7
circle 374 29.6 9 thin fill=pink
text 374 27 "k" center size=7
circle 424 89.6 9 thin fill=blue
text 424 87 "u" center size=7
arrow 424 80.6 424 39.6 navy
circle 424 29.6 9 thin fill=pink
text 424 27 "k" center size=7
text 74 7 "many-to-one" center bold size=7.2
text 174 7 "one-to-one" center bold size=7.2
text 270 7 "many-to-many" center bold size=7.2
text 382 7 "two-level" center bold size=7.2
:::

- **Many-to-one:** many user threads are mapped to one kernel thread. The thread management is done in user space, so it is efficient. But the **entire process blocks if one thread makes a blocking system call**, and threads cannot run in parallel on multiprocessors. Example: Green threads of Solaris.
- **One-to-one:** each user thread is mapped to a kernel thread. Another thread can run when one makes a blocking call, and threads can run **in parallel**. The drawback is that creating a user thread needs a kernel thread, so most systems **restrict the number of threads**. Examples: Linux, Windows.
- **Many-to-many:** many user threads are multiplexed to a **smaller or equal number** of kernel threads. Developers can create as many user threads as necessary, and the kernel threads can run in parallel. If a thread blocks, the kernel can schedule another.
- **Two-level model:** a many-to-many model that also allows a user thread to be **bound** to a kernel thread. Examples: IRIX, HP-UX, Tru64 UNIX.

| Point | Many-to-one | One-to-one | Many-to-many |
|---|---|---|---|
| Blocking call | Blocks the whole process | Blocks only that thread | Blocks only that thread |
| Parallel run on several CPUs | No | Yes | Yes |
| Number of user threads | Any | Limited | Any |

# 2.7 Thread Libraries

A **thread library** gives the programmer an API for creating and managing threads. It can be entirely in **user space** (a call is a local function call) or a **kernel-level library** (a call is a system call). The three main libraries are:

- **POSIX Pthreads:** user-level or kernel-level. It is a **specification** for thread behaviour, not an implementation. Used in Solaris, Linux, Mac OS X.
- **Win32 threads:** a kernel-level library on Windows.
- **Java threads:** managed by the JVM and implemented with the thread library of the host system.

**Pthreads program: sum of the first n integers in a separate thread**

```
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
int sum;                                 /* shared by the threads */
void *runner(void *param)                /* the thread starts here */
{
    int i, upper = atoi(param);
    sum = 0;
    for (i = 1; i <= upper; i++)
        sum += i;
    pthread_exit(0);
}
int main(int argc, char *argv[])
{
    pthread_t tid;                       /* thread identifier */
    pthread_attr_t attr;                 /* thread attributes */
    if (argc != 2) return 1;             /* usage: ./a.out 10 */
    pthread_attr_init(&attr);            /* default attributes */
    pthread_create(&tid, &attr, runner, argv[1]);
    pthread_join(tid, NULL);             /* wait for the thread */
    printf("sum = %d\n", sum);           /* 55 for the input 10 */
    return 0;
}
```

| Work | Pthreads | Win32 | Java |
|---|---|---|---|
| Create a thread | `pthread_create()` | `CreateThread()` | `new Thread(r)` and `start()` |
| Wait for a thread | `pthread_join()` | `WaitForSingleObject()` | `join()` |
| Function that runs | Any function | Any function | `run()` of a class that implements `Runnable` or extends `Thread` |
| Shared data | Global variables | Global variables | Reference to a shared object |

# 2.8 Threading Issues

1. **The fork() and exec() system calls.** If one thread calls `fork()`, does the new process duplicate all threads or only one? Some UNIX systems have **both versions**. If `exec()` is called immediately after forking, duplicating only the calling thread is enough, because `exec()` replaces the entire process, including all threads.
2. **Thread cancellation** is ending a thread before it has completed. The thread to be cancelled is the **target thread**.
   - **Asynchronous cancellation:** one thread immediately terminates the target thread. Resources may not be freed properly.
   - **Deferred cancellation:** the target thread checks periodically whether it should terminate, at **cancellation points**. It can end in an orderly way.
3. **Signal handling.** A **signal** in UNIX notifies a process that an event has occurred. It is generated by an event, delivered to a process, and must be handled, by a **default signal handler** or a **user-defined signal handler**. In a multithreaded program the signal can be delivered: to the thread to which it applies; to every thread; to certain threads; or to one specific thread that receives all signals. `kill(pid, signal)` sends a signal to a process, and `pthread_kill(tid, signal)` to a thread. Windows emulates signals with **asynchronous procedure calls (APCs)**.
4. **Thread pools.** Creating a thread for each request takes time, and unlimited threads could exhaust the system. A **thread pool** creates a number of threads at startup. They wait for work. When a request arrives, a thread of the pool is awakened to service it, and then it returns to the pool. If there is no free thread, the server waits.
   - Servicing a request with an existing thread is **faster** than creating a thread.
   - The pool **limits the number of threads** that exist at any one point.
5. **Thread-specific data.** Threads share the data of the process. Sometimes each thread needs its own copy of certain data, for example the identifier of a transaction.
6. **Scheduler activations.** In the many-to-many and two-level models an intermediate data structure is placed between the user and kernel threads: the **lightweight process (LWP)**. To the user-thread library it appears as a **virtual processor**. The kernel informs the application about certain events by an **upcall**, handled by an **upcall handler**. For example, when a thread is about to block, the kernel makes an upcall and allots a new virtual processor.

:::fig Lightweight process between a user thread and a kernel thread
type: draw
size: 460 41
poly 25 7 115 7 115 35 25 35 thin fill=blue
text 70 18.4 "user thread" center size=7.2
poly 145 7 255 7 255 35 145 35 thin fill=cream
text 200 22.7 "lightweight process" center size=7.2
text 200 14.1 "(virtual processor)" center size=7.2
arrow 115 21 145 21 navy
poly 285 7 375 7 375 35 285 35 thin fill=pink
text 330 18.4 "kernel thread" center size=7.2
arrow 255 21 285 21 navy
poly 400 7 450 7 450 35 400 35 thin fill=green
text 425 18.4 "CPU" center size=7.2
arrow 375 21 400 21 navy
:::

# 2.9 CPU Scheduling: Basic Concepts

When one process has to wait, the OS takes the CPU away from it and gives it to another process. So CPU scheduling is the basis of multiprogrammed operating systems.

**CPU-I/O burst cycle.** Process execution consists of a **cycle of CPU execution and I/O wait**. It begins with a CPU burst, followed by an I/O burst, then another CPU burst, and so on. The last CPU burst ends with a request to terminate. There are typically a **large number of short CPU bursts** and a small number of long ones. An I/O-bound program has many short CPU bursts; a CPU-bound program might have a few long ones.

:::fig Alternating sequence of CPU and I/O bursts
type: draw
size: 460 131
poly 80 107 300 107 300 125 80 125 thin fill=pink
text 190 113.4 "load, store, add, store, read from file" center size=7.2
text 316 113.4 "CPU burst" left bold size=7.2
poly 80 87 300 87 300 105 80 105 thin fill=blue
text 190 93.4 "wait for I/O" center size=7.2
text 316 93.4 "I/O burst" left bold size=7.2
poly 80 67 300 67 300 85 80 85 thin fill=pink
text 190 73.4 "store, increment index, write to file" center size=7.2
text 316 73.4 "CPU burst" left bold size=7.2
poly 80 47 300 47 300 65 80 65 thin fill=blue
text 190 53.4 "wait for I/O" center size=7.2
text 316 53.4 "I/O burst" left bold size=7.2
poly 80 27 300 27 300 45 80 45 thin fill=pink
text 190 33.4 "load, store, add, store, read from file" center size=7.2
text 316 33.4 "CPU burst" left bold size=7.2
poly 80 7 300 7 300 25 80 25 thin fill=blue
text 190 13.4 "wait for I/O" center size=7.2
text 316 13.4 "I/O burst" left bold size=7.2
:::

**CPU scheduler.** Whenever the CPU becomes idle, the short-term scheduler selects a process from the ready queue.

**Preemptive scheduling.** Scheduling decisions may take place when a process:

1. switches from the running to the **waiting** state (I/O request, or wait for a child);
2. switches from the running to the **ready** state (an interrupt occurs);
3. switches from the waiting to the **ready** state (completion of I/O);
4. **terminates**.

If scheduling takes place only in cases 1 and 4, it is **nonpreemptive (cooperative)**: a process keeps the CPU until it releases it. Otherwise it is **preemptive**: the CPU can be taken away. Preemptive scheduling has a cost, because access to shared data must be coordinated (Module 3).

**Dispatcher.** The dispatcher gives control of the CPU to the process selected by the scheduler. It involves **switching context, switching to user mode and jumping to the proper location** in the user program to restart it. The time it takes to stop one process and start another is the **dispatch latency**. It should be as short as possible.

# 2.10 Scheduling Criteria

| Criterion | Meaning | Goal |
|---|---|---|
| **CPU utilization** | Percentage of time the CPU is busy; 40% (light load) to 90% (heavy load) in a real system | Maximum |
| **Throughput** | Number of processes completed per unit time | Maximum |
| **Turnaround time** | Time from submission to completion | Minimum |
| **Waiting time** | Sum of the periods spent waiting in the ready queue | Minimum |
| **Response time** | Time from the submission of a request until the **first response** is produced | Minimum |

**Formulas used in all problems**

- **Turnaround time (TAT) = completion time − arrival time**
- **Waiting time (WT) = turnaround time − burst time**
- Response time = time of the first run − arrival time

The scheduling algorithm affects only the time that a process spends **waiting in the ready queue**. It does not affect the time of execution or I/O.

# 2.11 Scheduling Algorithms

## 2.11.1 First-come, first-served (FCFS)

The process that requests the CPU first gets it first. It is implemented with a **FIFO queue**. It is **nonpreemptive** and simple, but the average waiting time is often long.

:::note Example 6 (FCFS)
Three processes arrive at time 0 with the bursts P1 = 20 ms, P2 = 4 ms, P3 = 6 ms. Find the average waiting time for the order P1, P2, P3 and for the order P2, P3, P1.
**Order P1, P2, P3:** P1 runs 0 to 20, P2 20 to 24, P3 24 to 30. Waiting times: 0, 20, 24. Average = 44/3 = **14.67 ms**.
**Order P2, P3, P1:** P2 runs 0 to 4, P3 4 to 10, P1 10 to 30. Waiting times: P1 = 10, P2 = 0, P3 = 4. Average = 14/3 = **4.67 ms**.
:::

:::fig Gantt charts of FCFS for the two orders (Example 6)
type: draw
size: 460 80.6
text 70 47 "0" center size=6.4
poly 70 56.6 310 56.6 310 74.6 70 74.6 thin fill=blue
text 190 63 "P1" center bold size=7.2
text 310 47 "20" center size=6.4
poly 310 56.6 358 56.6 358 74.6 310 74.6 thin fill=cream
text 334 63 "P2" center bold size=7.2
text 358 47 "24" center size=6.4
poly 358 56.6 430 56.6 430 74.6 358 74.6 thin fill=green
text 394 63 "P3" center bold size=7.2
text 430 47 "30" center size=6.4
text 70 7 "0" center size=6.4
poly 70 16.6 118 16.6 118 34.6 70 34.6 thin fill=cream
text 94 23 "P2" center bold size=7.2
text 118 7 "4" center size=6.4
poly 118 16.6 190 16.6 190 34.6 118 34.6 thin fill=green
text 154 23 "P3" center bold size=7.2
text 190 7 "10" center size=6.4
poly 190 16.6 430 16.6 430 34.6 190 34.6 thin fill=blue
text 310 23 "P1" center bold size=7.2
text 430 7 "30" center size=6.4
text 62 63 "order 1" right size=6.8
text 62 23 "order 2" right size=6.8
:::

**Convoy effect:** all the other processes wait for one big process to get off the CPU. This lowers the utilization of the CPU and the devices. FCFS is not suitable for time-sharing systems.

## 2.11.2 Shortest-job-first (SJF)

The CPU is given to the process that has the **smallest next CPU burst**. If two are equal, FCFS is used. SJF is **optimal**: it gives the **minimum average waiting time** for a given set of processes.

:::note Example 7 (SJF, nonpreemptive)
Four processes arrive at time 0: P1 = 7, P2 = 5, P3 = 9, P4 = 2 ms.
Order: P4 (0 to 2), P2 (2 to 7), P1 (7 to 14), P3 (14 to 23).
Waiting times: P1 = 7, P2 = 2, P3 = 14, P4 = 0. Average = 23/4 = **5.75 ms**.
With FCFS the waiting times would be 0, 7, 12, 21, average 40/4 = 10 ms.
:::

The real difficulty is knowing the **length of the next CPU request**. It can be predicted as an **exponential average** of the measured lengths of the previous bursts:

**τ_{n+1} = α t_{n} + (1 − α) τ_{n}**, with 0 ≤ α ≤ 1

Here t_{n} is the length of the nth burst and τ_{n} the predicted value for it. If α = 0, recent history has no effect. If α = 1, only the most recent burst matters. Commonly α = 1/2.

:::note Example 8 (prediction of the next burst)
α = 1/2, τ_{0} = 8 ms, and the measured bursts are 6, 4, 6 and 10 ms. Find the predictions.
τ_{1} = (6 + 8)/2 = 7
τ_{2} = (4 + 7)/2 = 5.5
τ_{3} = (6 + 5.5)/2 = 5.75
τ_{4} = (10 + 5.75)/2 = **7.875 ms**
:::

**Preemptive SJF** is called **shortest-remaining-time-first (SRTF)**. If a new process arrives with a burst shorter than what is **left** of the running process, the running process is preempted.

:::note Example 9 (SRTF)
| Process | Arrival time | Burst time |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 1 | 4 |
| P3 | 3 | 1 |
| P4 | 4 | 5 |
At time 1, P2 (4) is shorter than the rest of P1 (6), so P1 is preempted. At time 3, P3 (1) is shorter than the rest of P2 (2). At time 4, P2 (2) is the shortest and runs until 6. Then P4 (5) runs until 11 and P1 (6) until 17.
Turnaround: P1 = 17 − 0 = 17, P2 = 6 − 1 = 5, P3 = 4 − 3 = 1, P4 = 11 − 4 = 7. Average = 30/4 = **7.5 ms**.
Waiting: P1 = 17 − 7 = 10, P2 = 5 − 4 = 1, P3 = 0, P4 = 7 − 5 = 2. Average = 13/4 = **3.25 ms**.
With nonpreemptive SJF the order is P1, P3, P2, P4 with the waiting times 0, 7, 4, 8 for P1 to P4, average 19/4 = 4.75 ms.
:::

:::fig Gantt chart of SRTF (Example 9)
type: draw
size: 460 40.6
text 60 7 "0" center size=6.4
poly 60 16.6 80 16.6 80 34.6 60 34.6 thin fill=blue
text 70 23 "P1" center bold size=7.2
text 80 7 "1" center size=6.4
poly 80 16.6 120 16.6 120 34.6 80 34.6 thin fill=cream
text 100 23 "P2" center bold size=7.2
text 120 7 "3" center size=6.4
poly 120 16.6 140 16.6 140 34.6 120 34.6 thin fill=green
text 130 23 "P3" center bold size=7.2
text 140 7 "4" center size=6.4
poly 140 16.6 180 16.6 180 34.6 140 34.6 thin fill=cream
text 160 23 "P2" center bold size=7.2
text 180 7 "6" center size=6.4
poly 180 16.6 280 16.6 280 34.6 180 34.6 thin fill=pink
text 230 23 "P4" center bold size=7.2
text 280 7 "11" center size=6.4
poly 280 16.6 400 16.6 400 34.6 280 34.6 thin fill=blue
text 340 23 "P1" center bold size=7.2
text 400 7 "17" center size=6.4
:::

## 2.11.3 Priority scheduling

A **priority** is associated with each process, and the CPU is given to the process with the **highest priority**. Equal priorities use FCFS. In these notes **low numbers mean high priority**. SJF is a special case, in which the priority is the inverse of the next CPU burst.

- **Internal priorities** use measurable quantities: time limits, memory needs, number of open files.
- **External priorities** are set outside the OS: importance of the process, funds paid.
- It can be **preemptive** (a new process with a higher priority takes the CPU) or **nonpreemptive** (it is put at the head of the ready queue).

:::note Example 10 (priority, nonpreemptive)
All processes arrive at time 0.
| Process | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|
| Burst | 8 | 2 | 3 | 4 | 3 |
| Priority | 3 | 1 | 4 | 2 | 5 |
Order: P2 (0 to 2), P4 (2 to 6), P1 (6 to 14), P3 (14 to 17), P5 (17 to 20).
Waiting: P1 = 6, P2 = 0, P3 = 14, P4 = 2, P5 = 17. Average = 39/5 = **7.8 ms**.
Turnaround: 14, 2, 17, 6, 20. Average = 59/5 = **11.8 ms**.
:::

**Problem: indefinite blocking (starvation).** A low-priority process may wait for ever in a heavily loaded system. **Solution: aging**, which gradually increases the priority of processes that wait for a long time.

:::note Example 11 (aging)
Priorities range from 127 (low) to 0 (high). The priority of a waiting process is raised by 1 every 15 minutes. How long does it take a process of priority 127 to reach priority 0?
127 × 15 min = 1905 min = 31.75 hours, so **about 32 hours** at the most.
:::

## 2.11.4 Round-robin (RR)

RR is designed for **time-sharing systems**. It is like FCFS with **preemption**. A small unit of time, the **time quantum** or time slice, is defined (generally 10 to 100 ms). The ready queue is a **circular queue**. The scheduler gives the CPU to each process for up to 1 time quantum.

- If the burst is less than 1 quantum, the process releases the CPU itself.
- Otherwise the timer goes off, and the process is put at the **tail** of the ready queue.

:::note Example 12 (round robin)
Use the processes of Example 6 (P1 = 20, P2 = 4, P3 = 6) with a time quantum of 4 ms.
P1 (0 to 4), P2 (4 to 8), P3 (8 to 12), P1 (12 to 16), P3 (16 to 18), P1 (18 to 30).
Turnaround: P1 = 30, P2 = 8, P3 = 18. Average = 56/3 = **18.67 ms**.
Waiting: P1 = 30 − 20 = 10, P2 = 8 − 4 = 4, P3 = 18 − 6 = 12. Average = 26/3 = **8.67 ms**.
:::

:::fig Gantt chart of round robin, q = 4 (Example 12)
type: draw
size: 460 40.6
text 50 7 "0" center size=6.4
poly 50 16.6 98 16.6 98 34.6 50 34.6 thin fill=blue
text 74 23 "P1" center bold size=7.2
text 98 7 "4" center size=6.4
poly 98 16.6 146 16.6 146 34.6 98 34.6 thin fill=cream
text 122 23 "P2" center bold size=7.2
text 146 7 "8" center size=6.4
poly 146 16.6 194 16.6 194 34.6 146 34.6 thin fill=green
text 170 23 "P3" center bold size=7.2
text 194 7 "12" center size=6.4
poly 194 16.6 242 16.6 242 34.6 194 34.6 thin fill=blue
text 218 23 "P1" center bold size=7.2
text 242 7 "16" center size=6.4
poly 242 16.6 266 16.6 266 34.6 242 34.6 thin fill=green
text 254 23 "P3" center bold size=7.2
text 266 7 "18" center size=6.4
poly 266 16.6 314 16.6 314 34.6 266 34.6 thin fill=blue
text 290 23 "P1" center bold size=7.2
text 314 7 "22" center size=6.4
poly 314 16.6 362 16.6 362 34.6 314 34.6 thin fill=blue
text 338 23 "P1" center bold size=7.2
text 362 7 "26" center size=6.4
poly 362 16.6 410 16.6 410 34.6 362 34.6 thin fill=blue
text 386 23 "P1" center bold size=7.2
text 410 7 "30" center size=6.4
:::

With n processes and the quantum q, each process gets 1/n of the CPU time in pieces of at most q units. **No process waits more than (n − 1) × q** time units until its next quantum. For example, 5 processes with q = 20 ms: each gets up to 20 ms every 100 ms.

**Effect of the time quantum:**

- If q is **very large**, RR becomes the same as **FCFS**.
- If q is **very small**, there are too many **context switches**.
- q should be large compared with the context-switch time. A rule of thumb: **80% of the CPU bursts should be shorter than q**.

:::note Example 13 (number of context switches)
One process has a burst of 10 time units. How many context switches occur during it for q = 12, 6 and 1?
q = 12: it ends in one quantum, **0** switches. q = 6: two quanta, **1** switch. q = 1: ten quanta, **9** switches.
:::

## 2.11.5 Multilevel queue scheduling

Processes are classified into groups, for example **foreground (interactive)** and **background (batch)**. The ready queue is divided into several separate queues. A process is **permanently assigned** to one queue, according to its memory size, priority or type. Each queue has its own algorithm: RR for the foreground and FCFS for the background.

:::fig Multilevel queue scheduling
type: draw
size: 460 135
text 230 123 "highest priority" center italic size=6.8
poly 120 101.6 340 101.6 340 117.6 120 117.6 thin fill=pink
text 230 107 "system processes" center size=7.2
arrow 86 109.6 119 109.6 navy
arrow 341 109.6 374 109.6 navy
poly 120 80.6 340 80.6 340 96.6 120 96.6 thin fill=blue
text 230 86 "interactive processes" center size=7.2
arrow 86 88.6 119 88.6 navy
arrow 341 88.6 374 88.6 navy
poly 120 59.6 340 59.6 340 75.6 120 75.6 thin fill=cream
text 230 65 "interactive editing processes" center size=7.2
arrow 86 67.6 119 67.6 navy
arrow 341 67.6 374 67.6 navy
poly 120 38.6 340 38.6 340 54.6 120 54.6 thin fill=green
text 230 44 "batch processes" center size=7.2
arrow 86 46.6 119 46.6 navy
arrow 341 46.6 374 46.6 navy
poly 120 17.6 340 17.6 340 33.6 120 33.6 thin fill=grey
text 230 23 "student processes" center size=7.2
arrow 86 25.6 119 25.6 navy
arrow 341 25.6 374 25.6 navy
text 230 7 "lowest priority" center italic size=6.8
:::

Scheduling among the queues can be:

- **Fixed-priority preemptive:** no process in a lower queue runs unless all higher queues are empty. Low queues may starve.
- **Time slice among the queues:** each queue gets a certain portion of the CPU time, for example 80% for the foreground (RR) and 20% for the background (FCFS).

## 2.11.6 Multilevel feedback queue scheduling

Here a process **can move between queues**. The idea is to separate processes according to their CPU bursts. If a process uses too much CPU time, it is moved to a lower-priority queue. A process that waits too long may be moved to a higher-priority queue; this aging prevents starvation.

:::fig Multilevel feedback queues
type: draw
size: 460 101
poly 155 75 305 75 305 95 155 95 thin fill=pink
text 230 82.3 "queue 0: quantum = 8" center bold size=7.4
arrow 110 85 154 85 navy
arrow 306 85 390 85 navy
text 394 82.4 "done" left italic size=6.8
poly 155 41 305 41 305 61 155 61 thin fill=blue
text 230 48.3 "queue 1: quantum = 16" center bold size=7.4
arrow 110 51 154 51 navy
arrow 306 51 390 51 navy
text 394 48.4 "done" left italic size=6.8
poly 155 7 305 7 305 27 155 27 thin fill=green
text 230 14.3 "queue 2: FCFS" center bold size=7.4
arrow 110 17 154 17 navy
arrow 306 17 390 17 navy
text 394 14.4 "done" left italic size=6.8
text 106 82.4 "new" right italic size=6.8
pline 330.0 85 330.0 68 132.0 68 navy
arrow 132 68 132 52 navy
text 336 68.4 "not finished: move down" left size=6.6
pline 330.0 51 330.0 34 132.0 34 navy
arrow 132 34 132 18 navy
text 336 34.4 "not finished: move down" left size=6.6
:::

A process that enters queue 0 gets 8 ms. If it does not finish, it is moved to queue 1. There it gets 16 ms. If it still does not finish, it goes to queue 2, which runs FCFS only when queues 0 and 1 are empty.

:::note Example 14 (multilevel feedback queue)
In the scheme with the quanta 8 and 16 and FCFS, how does a single process with a burst of 40 ms run?
8 ms in queue 0, 16 ms in queue 1, and the remaining 40 − 24 = **16 ms in queue 2**. A process with a burst of 8 ms or less never leaves queue 0, so short jobs are served quickly.
:::

The scheduler is defined by: the number of queues; the scheduling algorithm for each queue; the method to **upgrade** a process; the method to **demote** a process; and the method to decide which queue a process enters. It is the **most general** and also the most complex algorithm.

## 2.11.7 All algorithms on one set of processes

:::note Example 15 (comparison, a typical exam problem)
| Process | Arrival | Burst | Priority |
|---|---|---|---|
| P1 | 0 | 6 | 3 |
| P2 | 1 | 4 | 1 |
| P3 | 2 | 8 | 4 |
| P4 | 3 | 2 | 2 |
Find the average turnaround time (TAT) and the average waiting time (WT) for FCFS, SJF (nonpreemptive), SRTF, priority (nonpreemptive and preemptive) and RR with q = 2. A new process enters the ready queue before a process whose quantum ends at the same instant.
:::

**Gantt charts** (the numbers are the times at which each run begins and ends):

:::fig Gantt charts for Example 15 (np = nonpreemptive, pre = preemptive)
type: draw
size: 460 202.6
text 88 186.5 "FCFS" right bold size=7
text 96 172 "0" center size=6.4
poly 96 181.6 198 181.6 198 196.6 96 196.6 thin fill=blue
text 147 186.6 "P1" center bold size=7
text 198 172 "6" center size=6.4
poly 198 181.6 266 181.6 266 196.6 198 196.6 thin fill=cream
text 232 186.6 "P2" center bold size=7
text 266 172 "10" center size=6.4
poly 266 181.6 402 181.6 402 196.6 266 196.6 thin fill=green
text 334 186.6 "P3" center bold size=7
text 402 172 "18" center size=6.4
poly 402 181.6 436 181.6 436 196.6 402 196.6 thin fill=pink
text 419 186.6 "P4" center bold size=7
text 436 172 "20" center size=6.4
text 88 153.5 "SJF" right bold size=7
text 96 139 "0" center size=6.4
poly 96 148.6 198 148.6 198 163.6 96 163.6 thin fill=blue
text 147 153.6 "P1" center bold size=7
text 198 139 "6" center size=6.4
poly 198 148.6 232 148.6 232 163.6 198 163.6 thin fill=pink
text 215 153.6 "P4" center bold size=7
text 232 139 "8" center size=6.4
poly 232 148.6 300 148.6 300 163.6 232 163.6 thin fill=cream
text 266 153.6 "P2" center bold size=7
text 300 139 "12" center size=6.4
poly 300 148.6 436 148.6 436 163.6 300 163.6 thin fill=green
text 368 153.6 "P3" center bold size=7
text 436 139 "20" center size=6.4
text 88 120.5 "SRTF" right bold size=7
text 96 106 "0" center size=6.4
poly 96 115.6 113 115.6 113 130.6 96 130.6 thin fill=blue
text 104.5 120.6 "P1" center bold size=7
text 113 106 "1" center size=6.4
poly 113 115.6 181 115.6 181 130.6 113 130.6 thin fill=cream
text 147 120.6 "P2" center bold size=7
text 181 106 "5" center size=6.4
poly 181 115.6 215 115.6 215 130.6 181 130.6 thin fill=pink
text 198 120.6 "P4" center bold size=7
text 215 106 "7" center size=6.4
poly 215 115.6 300 115.6 300 130.6 215 130.6 thin fill=blue
text 257.5 120.6 "P1" center bold size=7
text 300 106 "12" center size=6.4
poly 300 115.6 436 115.6 436 130.6 300 130.6 thin fill=green
text 368 120.6 "P3" center bold size=7
text 436 106 "20" center size=6.4
text 88 87.5 "Priority (np)" right bold size=7
text 96 73 "0" center size=6.4
poly 96 82.6 198 82.6 198 97.6 96 97.6 thin fill=blue
text 147 87.6 "P1" center bold size=7
text 198 73 "6" center size=6.4
poly 198 82.6 266 82.6 266 97.6 198 97.6 thin fill=cream
text 232 87.6 "P2" center bold size=7
text 266 73 "10" center size=6.4
poly 266 82.6 300 82.6 300 97.6 266 97.6 thin fill=pink
text 283 87.6 "P4" center bold size=7
text 300 73 "12" center size=6.4
poly 300 82.6 436 82.6 436 97.6 300 97.6 thin fill=green
text 368 87.6 "P3" center bold size=7
text 436 73 "20" center size=6.4
text 88 54.5 "Priority (pre)" right bold size=7
text 96 40 "0" center size=6.4
poly 96 49.6 113 49.6 113 64.6 96 64.6 thin fill=blue
text 104.5 54.6 "P1" center bold size=7
text 113 40 "1" center size=6.4
poly 113 49.6 181 49.6 181 64.6 113 64.6 thin fill=cream
text 147 54.6 "P2" center bold size=7
text 181 40 "5" center size=6.4
poly 181 49.6 215 49.6 215 64.6 181 64.6 thin fill=pink
text 198 54.6 "P4" center bold size=7
text 215 40 "7" center size=6.4
poly 215 49.6 300 49.6 300 64.6 215 64.6 thin fill=blue
text 257.5 54.6 "P1" center bold size=7
text 300 40 "12" center size=6.4
poly 300 49.6 436 49.6 436 64.6 300 64.6 thin fill=green
text 368 54.6 "P3" center bold size=7
text 436 40 "20" center size=6.4
text 88 21.5 "RR, q = 2" right bold size=7
text 96 7 "0" center size=6.4
poly 96 16.6 130 16.6 130 31.6 96 31.6 thin fill=blue
text 113 21.6 "P1" center bold size=7
text 130 7 "2" center size=6.4
poly 130 16.6 164 16.6 164 31.6 130 31.6 thin fill=cream
text 147 21.6 "P2" center bold size=7
text 164 7 "4" center size=6.4
poly 164 16.6 198 16.6 198 31.6 164 31.6 thin fill=green
text 181 21.6 "P3" center bold size=7
text 198 7 "6" center size=6.4
poly 198 16.6 232 16.6 232 31.6 198 31.6 thin fill=blue
text 215 21.6 "P1" center bold size=7
text 232 7 "8" center size=6.4
poly 232 16.6 266 16.6 266 31.6 232 31.6 thin fill=pink
text 249 21.6 "P4" center bold size=7
text 266 7 "10" center size=6.4
poly 266 16.6 300 16.6 300 31.6 266 31.6 thin fill=cream
text 283 21.6 "P2" center bold size=7
text 300 7 "12" center size=6.4
poly 300 16.6 334 16.6 334 31.6 300 31.6 thin fill=green
text 317 21.6 "P3" center bold size=7
text 334 7 "14" center size=6.4
poly 334 16.6 368 16.6 368 31.6 334 31.6 thin fill=blue
text 351 21.6 "P1" center bold size=7
text 368 7 "16" center size=6.4
poly 368 16.6 402 16.6 402 31.6 368 31.6 thin fill=green
text 385 21.6 "P3" center bold size=7
text 402 7 "18" center size=6.4
poly 402 16.6 436 16.6 436 31.6 402 31.6 thin fill=green
text 419 21.6 "P3" center bold size=7
text 436 7 "20" center size=6.4
:::

| Algorithm | TAT of P1, P2, P3, P4 | Average TAT | WT of P1, P2, P3, P4 | Average WT |
|---|---|---|---|---|
| FCFS | 6, 9, 16, 17 | 12.0 | 0, 5, 8, 15 | 7.0 |
| SJF | 6, 11, 18, 5 | 10.0 | 0, 7, 10, 3 | 5.0 |
| **SRTF** | 12, 4, 18, 4 | **9.5** | 6, 0, 10, 2 | **4.5** |
| Priority (nonpreemptive) | 6, 9, 18, 9 | 10.5 | 0, 5, 10, 7 | 5.5 |
| Priority (preemptive) | 12, 4, 18, 4 | 9.5 | 6, 0, 10, 2 | 4.5 |
| RR (q = 2) | 16, 11, 18, 7 | 13.0 | 10, 7, 10, 5 | 8.0 |

**Steps for P1 in RR:** it completes at 16, so TAT = 16 − 0 = 16 and WT = 16 − 6 = 10.

SRTF gives the smallest average waiting time. RR gives a larger waiting time but the **best response**: every process gets the CPU soon after it arrives.

| Algorithm | Preemptive? | Advantage | Disadvantage |
|---|---|---|---|
| **FCFS** | No | Simple | Convoy effect, long waiting |
| **SJF** | No | Minimum average waiting time | Next burst is not known; long jobs may starve |
| **SRTF** | Yes | Better than SJF if arrivals differ | More context switches |
| **Priority** | Both | Important jobs first | Starvation (cure: aging) |
| **RR** | Yes | Good response, fair | Depends on q; higher turnaround time |
| **Multilevel queue** | Both | Different algorithm for each class | Rigid; low queues may starve |
| **Multilevel feedback** | Yes | Flexible, adapts to the bursts | Complex |

## 2.11.8 Program: round robin in C

```
#include <stdio.h>
int main(void)                       /* all processes arrive at time 0 */
{
    int n, q, i, t = 0, done = 0, b[20], r[20], wt, tat;
    float sw = 0, st = 0;
    printf("Number of processes and time quantum: ");
    scanf("%d %d", &n, &q);
    for (i = 0; i < n; i++) {
        printf("Burst of P%d: ", i + 1);
        scanf("%d", &b[i]);
        r[i] = b[i];                 /* remaining time */
    }
    while (done < n)
        for (i = 0; i < n; i++) {
            if (r[i] == 0) continue; /* already finished */
            int run = r[i] < q ? r[i] : q;
            t += run;
            r[i] -= run;
            if (r[i] == 0) {         /* completed at time t */
                done++;
                tat = t;
                wt = tat - b[i];
                st += tat;
                sw += wt;
                printf("P%d: turnaround %d, waiting %d\n", i + 1, tat, wt);
            }
        }
    printf("Average turnaround %.2f, average waiting %.2f\n", st / n, sw / n);
    return 0;
}
```

For the bursts 20, 4, 6 and the quantum 4 it prints the averages 18.67 and 8.67, as in Example 12.

# 2.12 Thread Scheduling

On systems with kernel threads, the OS schedules **kernel-level threads**, not processes.

- **Process-contention scope (PCS).** In the many-to-one and many-to-many models, the thread library schedules user threads to run on an available LWP. The competition for the CPU is among threads of the **same process**. It is done by priority, and it is preemptive.
- **System-contention scope (SCS).** The kernel decides which kernel thread to schedule onto a CPU. The competition is among **all threads in the system**. Systems with the one-to-one model (Windows, Solaris, Linux) use only SCS.

**Pthread scheduling.** The contention scope can be given during thread creation:

- `PTHREAD_SCOPE_PROCESS` schedules threads by PCS;
- `PTHREAD_SCOPE_SYSTEM` schedules threads by SCS.

The functions are `pthread_attr_setscope(&attr, scope)` and `pthread_attr_getscope(&attr, &scope)`. Linux and Mac OS X allow only `PTHREAD_SCOPE_SYSTEM`.

# 2.13 Multiple-Processor Scheduling

With several CPUs, **load sharing** becomes possible, but scheduling is more complex. We consider **homogeneous** processors (all identical).

**Approaches**

- **Asymmetric multiprocessing:** a single processor, the **master server**, handles all scheduling decisions and I/O processing. The others execute only user code. It is simple, because only one processor accesses the system data structures.
- **Symmetric multiprocessing (SMP):** each processor is **self-scheduling**. All processes may be in a common ready queue, or each processor may have its own private queue. Two processors must not choose the same process. Windows, Solaris, Linux and Mac OS X support SMP.

**Processor affinity.** A process that runs on a processor fills the cache of that processor with its data. If it moves to another processor, the first cache must be invalidated and the second refilled. So most SMP systems try to **keep a process on the same processor**.

- **Soft affinity:** the OS tries to keep the process on the same processor but does not guarantee it.
- **Hard affinity:** the process can specify that it must not move to other processors. Linux has system calls for this.

**Load balancing** keeps the workload evenly distributed. It is needed only if each processor has its own private queue.

- **Push migration:** a specific task periodically checks the load on each processor and moves (pushes) processes from overloaded to idle or less busy processors.
- **Pull migration:** an idle processor pulls a waiting task from a busy processor.

Load balancing often **counteracts the benefits of processor affinity**.

:::fig Load balancing by push and pull migration
type: draw
size: 460 109.4
poly 55 59 165 59 165 89 55 89 thin fill=grey
text 110 97.4 "CPU 0 (busy)" center bold size=7.4
text 110 47.4 "private ready queue" center italic size=6.6
poly 61.5 64 82.5 64 82.5 84 61.5 84 thin fill=blue
text 72 71.6 "T1" center size=6.8
poly 86.5 64 107.5 64 107.5 84 86.5 84 thin fill=blue
text 97 71.6 "T2" center size=6.8
poly 111.5 64 132.5 64 132.5 84 111.5 84 thin fill=blue
text 122 71.6 "T3" center size=6.8
poly 136.5 64 157.5 64 157.5 84 136.5 84 thin fill=blue
text 147 71.6 "T4" center size=6.8
poly 295 59 405 59 405 89 295 89 thin fill=grey
text 350 97.4 "CPU 1 (idle)" center bold size=7.4
text 350 47.4 "private ready queue" center italic size=6.6
arrow 166 80 294 80 red
text 230 85.4 "push: a task moves work away" center size=6.8
arrow 166 68 294 68 navy
text 230 56.4 "pull: the idle CPU takes work" center size=6.8
poly 105 7 355 7 355 25 105 25 thin fill=cream
text 230 13.4 "shared main memory" center size=7.2
:::

**Multicore processors.** When a processor accesses memory, it may wait a long time for the data (**memory stall**). So many designs have **two or more hardware threads per core**. If one thread stalls, the core switches to the other. To the OS each hardware thread appears as a **logical processor**: a chip with 4 cores and 2 threads per core looks like 8 processors.

- **Coarse-grained multithreading:** a thread runs until a long-latency event such as a memory stall occurs. The cost of switching is high, because the instruction pipeline must be flushed.
- **Fine-grained (interleaved) multithreading:** the switch is made at a much finer level, typically at the boundary of an instruction cycle. The cost is small.

# 2.14 Practice (with answers)

:::panel
1. **What does `fork()` return?** 0 to the child, the pid of the child to the parent, a negative value on failure.
2. **How many processes in all after four `fork()` calls in a row?** 2^{4} = 16.
3. **Which parts are shared by the threads of a process?** Code, data and files. Each thread has its own registers and stack.
4. **P1, P2, P3 arrive at 0 with the bursts 3, 6, 4. Find the average waiting time for RR with q = 2.** P1 0 to 2, P2 2 to 4, P3 4 to 6, P1 6 to 7, P2 7 to 9, P3 9 to 11, P2 11 to 13. Waiting: 4, 7, 7. Average 18/3 = 6.
5. **P1 (0, 5), P2 (2, 3), P3 (4, 1) are given as (arrival, burst). Find the average waiting time for SRTF.** P1 0 to 5 (at time 2 it has 3 left, equal to P2, so it goes on; at time 4 it has 1 left, equal to P3), P3 5 to 6, P2 6 to 9. Waiting: 0, 4, 1. Average 5/3 = 1.67.
6. **Which algorithm causes the convoy effect?** FCFS.
7. **What does α = 0 mean in the exponential average?** τ_{n+1} = τ_{n}: the recent burst is ignored.
8. **Four processes, q = 25 ms. What is the longest wait for the next quantum?** (4 − 1) × 25 = 75 ms.
9. **Why is a thread pool useful?** No time is lost in creating threads, and their number is limited.
10. **Which migration is started by an idle processor?** Pull migration.
:::

# Quick Revision

:::panel
- Process = program in execution: text, data, heap, stack, program counter.
- States: new, ready, running, waiting, terminated. PCB keeps all the information of a process.
- Long-term scheduler controls the degree of multiprogramming; short-term gives the CPU.
- `fork()` copies, `exec()` loads a new program, `wait()` waits, `exit()` ends.
- IPC: shared memory (fast) and message passing (direct or indirect, blocking or not, buffering).
- Thread: own ID, PC, registers, stack. Models: many-to-one, one-to-one, many-to-many.
- TAT = completion − arrival; WT = TAT − burst.
- FCFS: convoy effect. SJF: optimal. SRTF: preemptive SJF. Priority: starvation, aging. RR: time quantum.
- Next burst: τ_{n+1} = α t_{n} + (1 − α) τ_{n}.
- Multiprocessors: SMP, processor affinity, push and pull migration.
:::

# 2.15 Important Exam Questions

:::panel
1. What is a process? Explain the process states with a diagram and the contents of the PCB.
2. Explain the three types of schedulers and the context switch.
3. Explain process creation and termination with a C program that uses `fork()`, `exec()` and `wait()`.
4. What is interprocess communication? Explain the shared-memory and message-passing models. Give the producer-consumer code with a bounded buffer.
5. Explain the methods to implement a communication link: naming, synchronization and buffering.
6. What are the benefits of multithreaded programming? Explain the multithreading models.
7. Discuss the threading issues.
8. Explain the scheduling criteria. Distinguish between preemptive and nonpreemptive scheduling.
9. For a given set of processes draw the Gantt charts for FCFS, SJF, SRTF, priority and RR, and find the average waiting and turnaround times.
10. Explain multilevel queue and multilevel feedback queue scheduling.
11. What is starvation? How does aging solve it?
12. Write a note on multiple-processor scheduling: affinity, load balancing, multicore processors.
:::
