---
code: BCS303
subject: Operating Systems
scheme: VTU 2022 Scheme
module: 4
title: Memory Management and Virtual Memory
syllabus: Memory Management: Memory management strategies: Background; Swapping; Contiguous memory allocation; Paging; Structure of page table; Segmentation. Virtual Memory Management: Background; Demand paging; Copy-on-write; Page replacement; Allocation of frames; Thrashing. (Text book 1: Silberschatz, Galvin, Gagne, Operating System Principles, 8th edition: 8.1 to 8.6, 9.1 to 9.6)
---

# 4.1 Background

Memory is a large array of words or bytes, each with its own address. The CPU fetches instructions from memory at the address in the program counter. **Main memory and the registers are the only storage that the CPU can access directly.** Registers are accessed in one CPU clock cycle. A memory access may take many cycles, so a fast **cache** is placed between the CPU and main memory.

## 4.1.1 Basic hardware

Each process must have a separate memory space. Two registers give this protection:

- the **base register** holds the smallest legal physical address;
- the **limit register** holds the size of the range.

The CPU hardware compares **every address** generated in user mode with these registers. An illegal address causes a **trap** to the OS (addressing error). Only the OS can load the two registers, by a privileged instruction.

:::fig Hardware address protection with base and limit registers
type: draw
size: 460 109.6
poly 25 39.6 85 39.6 85 67.6 25 67.6 thin fill=pink
text 55 50.7 "CPU" center bold size=8
poly 138 36.6 202 36.6 202 70.6 138 70.6 thin fill=cream
text 170 55.3 "address" center size=7.2
text 170 46.7 "≥ base ?" center size=7.2
poly 252 36.6 328 36.6 328 70.6 252 70.6 thin fill=cream
text 290 55.3 "address <" center size=7.2
text 290 46.7 "base + limit ?" center size=7.2
poly 385 36.6 445 36.6 445 70.6 385 70.6 thin fill=green
text 415 50.9 "memory" center bold size=7.6
arrow 86 53.6 137 53.6 navy
text 111 58 "address" center size=6.8
arrow 203 53.6 251 53.6 navy
text 226 58 "yes" center size=6.8
arrow 329 53.6 384 53.6 navy
text 356 58 "yes" center size=6.8
poly 145 87.6 195 87.6 195 103.6 145 103.6 thin fill=blue
text 170 93.1 "base" center size=7
arrow 170 86.6 170 71.6 navy
poly 255 87.6 325 87.6 325 103.6 255 103.6 thin fill=blue
text 290 93.1 "base + limit" center size=7
arrow 290 86.6 290 71.6 navy
line 170 36.6 170 19.6 navy
line 290 36.6 290 19.6 navy
line 170 19.6 290 19.6 navy
text 174 25 "no" left size=6.8
text 294 25 "no" left size=6.8
text 230 7 "trap to the OS: addressing error" center bold size=7.2
:::

:::note Example 1 (base and limit registers)
base = 256000 and limit = 64000. Which addresses can the process access? Are 300500 and 320000 legal?
Legal range: 256000 to 256000 + 64000 − 1 = **319999**. The address 300500 is legal. 320000 is not less than base + limit, so it causes a **trap**.
:::

## 4.1.2 Address binding

A program resides on a disk as a binary executable file and must be brought into memory. Addresses in the source program are **symbolic** (such as `count`). A compiler binds them to **relocatable** addresses (such as "14 bytes from the beginning of this module"). The linkage editor or loader binds these to **absolute** addresses (such as 74014). The binding can be done at any of three steps:

| Time | Condition | Result |
|---|---|---|
| **Compile time** | It is known where the process will be in memory | **Absolute code**; must be recompiled if the starting location changes |
| **Load time** | It is not known at compile time | **Relocatable code**; if the starting address changes, only a reload is needed |
| **Execution time** | The process can be moved during its execution | Needs special hardware; most general-purpose systems use it |

:::fig Multistep processing of a user program
type: draw
size: 460 153
poly 75 133 325 133 325 147 75 147 thin fill=white
text 200 137.5 "source program" center size=7
poly 75 112 325 112 325 126 75 126 thin fill=pink
text 200 116.5 "compiler or assembler" center size=7
arrow 200 133 200 126.3 navy
poly 75 91 325 91 325 105 75 105 thin fill=white
text 200 95.5 "object module" center size=7
arrow 200 112 200 105.3 navy
poly 75 70 325 70 325 84 75 84 thin fill=pink
text 200 74.5 "linkage editor (+ other object modules)" center size=7
arrow 200 91 200 84.3 navy
poly 75 49 325 49 325 63 75 63 thin fill=white
text 200 53.5 "load module" center size=7
arrow 200 70 200 63.3 navy
poly 75 28 325 28 325 42 75 42 thin fill=pink
text 200 32.5 "loader (+ system library)" center size=7
arrow 200 49 200 42.3 navy
poly 75 7 325 7 325 21 75 21 thin fill=white
text 200 11.5 "in-memory binary image (+ dynamically linked libraries)" center size=7
arrow 200 28 200 21.3 navy
line 334 108 334 124 navy
line 330 108 334 108 navy
line 330 124 334 124 navy
text 340 113.4 "compile time" left bold size=7.4
line 334 32 334 88 navy
line 330 32 334 32 navy
line 330 88 334 88 navy
text 340 57.4 "load time" left bold size=7.4
line 334 8 334 20 navy
line 330 8 334 8 navy
line 330 20 334 20 navy
text 340 11.4 "execution time" left bold size=7.4
:::

## 4.1.3 Logical and physical address space

- **Logical (virtual) address:** generated by the CPU.
- **Physical address:** seen by the memory unit.

With compile-time and load-time binding they are the same. With execution-time binding they **differ**. The set of all logical addresses of a program is its **logical address space**, and the corresponding set of physical addresses is its **physical address space**. The mapping at run time is done by a hardware device, the **memory-management unit (MMU)**.

In a simple MMU the base register is called the **relocation register**. Its value is **added to every address** generated by a user process at the time it is sent to memory. The user program deals only with logical addresses and never sees the real physical addresses.

:::fig Dynamic relocation with a relocation register (Example 2)
type: draw
size: 460 90.4
poly 28 24 92 24 92 54 28 54 thin fill=pink
text 60 36.1 "CPU" center bold size=8
poly 355 16 435 16 435 62 355 62 thin fill=green
text 395 36.2 "memory" center bold size=7.8
poly 175 7 285 7 285 71 175 71 thin fill=cream
text 230 61.4 "MMU" center bold size=7.4
poly 184 44 240 44 240 58 184 58 thin fill=blue
text 212 48.5 "14000" center bold size=7
text 244 48.4 "" left size=6
circle 212 23 8
text 212 20.4 "+" center bold size=8
arrow 212 44 212 31.5 navy
text 230 78.4 "relocation register" center italic size=6.8
arrow 93 23 203 23 navy
text 146 27.4 "logical address" center size=6.8
text 146 12.4 "346" center bold size=7.2
arrow 221 23 354 23 navy
text 320 27.4 "physical address" center size=6.8
text 320 12.4 "14346" center bold size=7.2
:::

:::note Example 2 (dynamic relocation)
The relocation register holds 14000. Which physical address belongs to the logical address 346?
14000 + 346 = **14346**. Logical addresses from 0 to max are mapped to 14000 to 14000 + max.
:::

## 4.1.4 Dynamic loading, dynamic linking and shared libraries

- **Dynamic loading.** A routine is not loaded **until it is called**. All routines are kept on the disk in relocatable form. An unused routine is never loaded. This is useful for code that is rarely needed, such as error routines. No special support from the OS is necessary.
- **Static linking.** The library modules are combined by the loader into the binary program. Each program has its own copy.
- **Dynamic linking.** The linking is postponed until execution time. A **stub**, a small piece of code, is included in the image for each library-routine reference. It shows how to find the routine in memory or how to load it. When it is executed, it replaces itself with the address of the routine. All processes use **only one copy** of the library code. It needs help from the OS.
- **Shared libraries.** A library may be replaced by a new version, and all programs that refer to it use the new version automatically. Version information is kept so that a program does not use an incompatible version.

# 4.2 Swapping

A process must be in memory to be executed. It can be **swapped temporarily out of memory to a backing store** and brought back for continued execution. If a higher-priority process arrives, the memory manager can swap out a lower-priority process: this variant is called **roll out, roll in**.

:::fig Swapping of two processes using a disk as a backing store
type: draw
size: 460 126.6
poly 50 96.6 170 96.6 170 120.6 50 120.6 thin fill=pink
text 110 105.9 "operating system" center bold size=7.4
poly 50 16.6 170 16.6 170 96.6 50 96.6 thin fill=cream
text 110 54 "user space" center bold size=7.4
text 110 7 "" center size=6
poly 295 16.6 425 16.6 425 120.6 295 120.6 thin fill=grey
text 360 106 "backing store (disk)" center bold size=7.4
poly 315 73.6 405 73.6 405 95.6 315 95.6 thin fill=blue
text 360 82 "process P1" center size=7.2
poly 315 37.6 405 37.6 405 59.6 315 59.6 thin fill=green
text 360 46 "process P2" center size=7.2
arrow 171 76.6 313 85.6 navy
text 242 88 "(1) swap out" center size=7
arrow 313 47.6 171 44.6 navy
text 242 34 "(2) swap in" center size=7
:::

- The **backing store** is a fast disk. It must hold copies of all memory images and give direct access to them.
- With compile-time or load-time binding the process must return to the **same** memory space. With execution-time binding it can go to a **different** space.
- The main part of the swap time is **transfer time**, which is proportional to the amount of memory swapped.
- A process with **pending I/O** should not be swapped, because the I/O would use memory that now belongs to another process. Solutions: never swap such a process, or do I/O only into OS buffers.

:::note Example 3 (swap time)
A process of 60 MB is swapped to a disk with the transfer rate 40 MB per second and an average latency of 8 ms. How long do swap out and swap in take?
Transfer time = 60/40 = 1.5 s = 1500 ms. One swap = 1500 + 8 = 1508 ms. Swap out and swap in = 2 × 1508 = **3016 ms**. This is very long, so standard swapping is used in few systems. A modified version is used in many UNIX systems: swapping starts only when the memory is nearly full.
:::

# 4.3 Contiguous Memory Allocation

Memory is divided into two partitions: one for the resident OS (usually in low memory, together with the interrupt vector) and one for the user processes. Each process is in a **single contiguous section** of memory.

## 4.3.1 Memory mapping and protection

The **relocation register** holds the smallest physical address, and the **limit register** the range of logical addresses. Each logical address must be **less than the limit**. The MMU then adds the relocation register. The dispatcher loads both registers at every context switch.

:::fig Hardware support for relocation and limit registers
type: draw
size: 460 106.6
poly 22 36.6 78 36.6 78 64.6 22 64.6 thin fill=pink
text 50 47.7 "CPU" center bold size=8
poly 132 36.6 188 36.6 188 64.6 132 64.6 thin fill=cream
text 160 47.4 "<" center bold size=9
circle 280 50.6 11
text 280 48 "+" center bold size=9
poly 370 30.6 440 30.6 440 70.6 370 70.6 thin fill=green
text 405 47.8 "memory" center bold size=7.8
poly 125 84.6 195 84.6 195 100.6 125 100.6 thin fill=blue
text 160 90.1 "limit register" center size=7
poly 238 84.6 322 84.6 322 100.6 238 100.6 thin fill=blue
text 280 90.2 "relocation register" center size=6.8
arrow 160 83.6 160 65.6 navy
arrow 280 83.6 280 62.6 navy
arrow 79 50.6 131 50.6 navy
text 105 64.6 "logical" center size=6.4
text 105 56 "address" center size=6.4
arrow 189 50.6 268 50.6 navy
text 226 54 "yes" center size=6.8
arrow 292 50.6 369 50.6 navy
text 330 63.6 "physical" center size=6.4
text 330 55 "address" center size=6.4
arrow 160 35.6 160 18.6 navy
text 165 25 "no" left size=6.8
text 160 7 "trap: addressing error" center bold size=7.2
:::

## 4.3.2 Memory allocation

- **Fixed-sized partitions (MFT):** each partition contains exactly one process. The degree of multiprogramming is bound by the number of partitions. No longer in use.
- **Variable partitions (MVT):** the OS keeps a table of the free and occupied parts. A free block is a **hole**. When a process arrives, it gets a hole that is large enough. The rest of the hole is returned to the set. When a process ends, its block is released, and adjacent holes are merged.

The **dynamic storage-allocation problem** is how to satisfy a request of size n from a list of free holes:

- **First fit:** allocate the **first** hole that is big enough. The search stops at once. Fastest.
- **Best fit:** allocate the **smallest** hole that is big enough. The entire list must be searched unless it is ordered by size. It gives the smallest leftover hole.
- **Worst fit:** allocate the **largest** hole. It gives the largest leftover hole.

Simulations show that first fit and best fit are better than worst fit in both time and storage utilization.

:::note Example 4 (first, best and worst fit)
The free holes are 150 KB, 450 KB, 200 KB, 350 KB and 600 KB, in this order. Processes of 220 KB, 430 KB, 120 KB and 410 KB arrive in this order. How does each algorithm place them?
| Process | First fit | Best fit | Worst fit |
|---|---|---|---|
| 220 KB | 450 (230 left) | 350 (130 left) | 600 (380 left) |
| 430 KB | 600 (170 left) | 450 (20 left) | 450 (20 left) |
| 120 KB | 150 (30 left) | 130 left of the 350 hole (10 left) | 380 left of the 600 hole (260 left) |
| 410 KB | **must wait** | 600 (190 left) | **must wait** |
Here **best fit** is the most efficient: it places all four processes.
:::

:::fig Placement of the processes 220, 430, 120, 410 KB (Example 4)
type: draw
size: 460 136
text 88 108 "first fit" right bold size=7.4
poly 100 100.6 127 100.6 127 120.6 100 120.6 thin fill=white
text 113.5 91 "150" center size=6.4
poly 100 100.6 121.6 100.6 121.6 120.6 100 120.6 thin fill=green
text 110.8 108.2 "120" center size=6.6
poly 135 100.6 216 100.6 216 120.6 135 120.6 thin fill=white
text 175.5 91 "450" center size=6.4
poly 135 100.6 174.6 100.6 174.6 120.6 135 120.6 thin fill=blue
text 154.8 108.2 "220" center size=6.6
poly 224 100.6 260 100.6 260 120.6 224 120.6 thin fill=white
text 242 91 "200" center size=6.4
poly 268 100.6 331 100.6 331 120.6 268 120.6 thin fill=white
text 299.5 91 "350" center size=6.4
poly 339 100.6 447 100.6 447 120.6 339 120.6 thin fill=white
text 393 91 "600" center size=6.4
poly 339 100.6 416.4 100.6 416.4 120.6 339 120.6 thin fill=cream
text 377.7 108.2 "430" center size=6.6
text 88 66 "best fit" right bold size=7.4
poly 100 58.6 127 58.6 127 78.6 100 78.6 thin fill=white
text 113.5 49 "150" center size=6.4
poly 135 58.6 216 58.6 216 78.6 135 78.6 thin fill=white
text 175.5 49 "450" center size=6.4
poly 135 58.6 212.4 58.6 212.4 78.6 135 78.6 thin fill=cream
text 173.7 66.2 "430" center size=6.6
poly 224 58.6 260 58.6 260 78.6 224 78.6 thin fill=white
text 242 49 "200" center size=6.4
poly 268 58.6 331 58.6 331 78.6 268 78.6 thin fill=white
text 299.5 49 "350" center size=6.4
poly 268 58.6 307.6 58.6 307.6 78.6 268 78.6 thin fill=blue
text 287.8 66.2 "220" center size=6.6
poly 307.6 58.6 329.2 58.6 329.2 78.6 307.6 78.6 thin fill=green
text 318.4 66.2 "120" center size=6.6
poly 339 58.6 447 58.6 447 78.6 339 78.6 thin fill=white
text 393 49 "600" center size=6.4
poly 339 58.6 412.8 58.6 412.8 78.6 339 78.6 thin fill=pink
text 375.9 66.2 "410" center size=6.6
text 88 24 "worst fit" right bold size=7.4
poly 100 16.6 127 16.6 127 36.6 100 36.6 thin fill=white
text 113.5 7 "150" center size=6.4
poly 135 16.6 216 16.6 216 36.6 135 36.6 thin fill=white
text 175.5 7 "450" center size=6.4
poly 135 16.6 212.4 16.6 212.4 36.6 135 36.6 thin fill=cream
text 173.7 24.2 "430" center size=6.6
poly 224 16.6 260 16.6 260 36.6 224 36.6 thin fill=white
text 242 7 "200" center size=6.4
poly 268 16.6 331 16.6 331 36.6 268 36.6 thin fill=white
text 299.5 7 "350" center size=6.4
poly 339 16.6 447 16.6 447 36.6 339 36.6 thin fill=white
text 393 7 "600" center size=6.4
poly 339 16.6 378.6 16.6 378.6 36.6 339 36.6 thin fill=blue
text 358.8 24.2 "220" center size=6.6
poly 378.6 16.6 400.2 16.6 400.2 36.6 378.6 36.6 thin fill=green
text 389.4 24.2 "120" center size=6.6
text 270 124 "holes in KB; coloured = allocated to a process" center italic size=6.8
:::

## 4.3.3 Fragmentation

- **External fragmentation:** there is enough total free memory to satisfy a request, but the spaces are **not contiguous**. In Example 4 with first fit, 30 + 230 + 200 + 350 + 170 = 980 KB is free, but the process of 410 KB cannot be placed. Statistical analysis of first fit shows that for N allocated blocks another 0.5 N blocks are lost: the **50-percent rule**. One-third of the memory may be unusable.
- **Internal fragmentation:** the allocated memory may be slightly **larger than the requested memory**. The unused memory is inside a partition.

**Solutions to external fragmentation:**

1. **Compaction:** move the memory contents so that all free memory is together in one large block. It is possible only if relocation is **dynamic** (execution-time binding), and it can be expensive.
2. Permit the physical address space of a process to be **noncontiguous**: **paging** and **segmentation**.

# 4.4 Paging

Paging permits the physical address space of a process to be **noncontiguous**. It avoids external fragmentation and the need for compaction.

## 4.4.1 Basic method

- Physical memory is broken into fixed-sized blocks called **frames**.
- Logical memory is broken into blocks of the same size called **pages**.
- When a process is to be executed, its pages are loaded into **any available frames**.

Every address generated by the CPU has two parts: a **page number (p)**, used as an index into the **page table**, and a **page offset (d)**. The page table holds the base address (frame number f) of each page in physical memory. The frame number combined with the offset is the physical address.

:::fig Paging hardware
type: draw
size: 460 118.6
poly 15 68.6 65 68.6 65 96.6 15 96.6 thin fill=pink
text 40 79.7 "CPU" center bold size=8
poly 103 73.6 137 73.6 137 91.6 103 91.6 thin fill=blue
text 120 79.9 "p" center bold size=7.6
poly 137 73.6 171 73.6 171 91.6 137 91.6 thin fill=cream
text 154 79.9 "d" center bold size=7.6
arrow 66 82.6 102 82.6 navy
text 112 95 "logical address" center italic size=6.8
poly 253 73.6 287 73.6 287 91.6 253 91.6 thin fill=green
text 270 79.9 "f" center bold size=7.6
poly 287 73.6 321 73.6 321 91.6 287 91.6 thin fill=cream
text 304 79.9 "d" center bold size=7.6
text 264 95 "physical address" center italic size=6.8
arrow 322 82.6 364 82.6 navy
poly 365 28.6 455 28.6 455 112.6 365 112.6 thin fill=grey
poly 365 61.6 455 61.6 455 79.6 365 79.6 thin fill=green
text 410 68 "frame f" center size=7.2
text 410 100 "physical memory" center bold size=7
poly 170 14.6 230 14.6 230 54.6 170 54.6 thin fill=white
poly 170 26.6 230 26.6 230 38.6 170 38.6 thin fill=green
text 200 30.1 "f" center bold size=7
text 200 7 "" center size=6
text 236 18 "page table" left bold size=7
pline 120 72.6 120 32.6 navy
arrow 120 32.6 169 32.6 navy
text 116 50 "p" right size=7
pline 231 32.6 270 32.6 navy
arrow 270 32.6 270 73.1 navy
pline 154 92.1 154 110.6 304 110.6 navy
arrow 304 110.6 304 92.4 navy
:::

The page size is a **power of 2**, typically between 512 bytes and 16 MB. If the logical address space is 2^{m} and the page size 2^{n}, the high-order **m − n bits** are the page number and the low-order **n bits** are the offset.

:::fig Paging model of logical and physical memory (table of Example 5)
type: draw
size: 460 152.4
text 70 138.4 "logical memory" center bold size=7.2
text 210 138.4 "page table" center bold size=7.2
text 370 138.4 "physical memory" center bold size=7.2
poly 30 107 110 107 110 131 30 131 thin fill=blue
text 70 116.4 "page 0" center size=7.2
text 184 116.4 "0" right size=7
poly 190 107 230 107 230 131 190 131 thin fill=blue
text 210 116.3 "5" center bold size=7.4
poly 30 83 110 83 110 107 30 107 thin fill=cream
text 70 92.4 "page 1" center size=7.2
text 184 92.4 "1" right size=7
poly 190 83 230 83 230 107 190 107 thin fill=cream
text 210 92.3 "2" center bold size=7.4
poly 30 59 110 59 110 83 30 83 thin fill=green
text 70 68.4 "page 2" center size=7.2
text 184 68.4 "2" right size=7
poly 190 59 230 59 230 83 190 83 thin fill=green
text 210 68.3 "7" center bold size=7.4
poly 30 35 110 35 110 59 30 59 thin fill=pink
text 70 44.4 "page 3" center size=7.2
text 184 44.4 "3" right size=7
poly 190 35 230 35 230 59 190 59 thin fill=pink
text 210 44.3 "1" center bold size=7.4
poly 325 119 415 119 415 135 325 135 thin fill=white
text 320 124.4 "0" right size=7
poly 325 103 415 103 415 119 325 119 thin fill=pink
text 370 108.5 "page 3" center size=7
text 320 108.4 "1" right size=7
poly 325 87 415 87 415 103 325 103 thin fill=cream
text 370 92.5 "page 1" center size=7
text 320 92.4 "2" right size=7
poly 325 71 415 71 415 87 325 87 thin fill=white
text 320 76.4 "3" right size=7
poly 325 55 415 55 415 71 325 71 thin fill=white
text 320 60.4 "4" right size=7
poly 325 39 415 39 415 55 325 55 thin fill=blue
text 370 44.5 "page 0" center size=7
text 320 44.4 "5" right size=7
poly 325 23 415 23 415 39 325 39 thin fill=white
text 320 28.4 "6" right size=7
poly 325 7 415 7 415 23 325 23 thin fill=green
text 370 12.5 "page 2" center size=7
text 320 12.4 "7" right size=7
arrow 231 119 308 47 navy
arrow 231 95 308 95 navy
arrow 231 71 308 15 navy
arrow 231 47 308 111 navy
text 320 140.4 "frame" right italic size=6.4
:::

**Physical address = frame number × page size + offset**

:::note Example 5 (address translation)
The page size is 1 KB = 1024 bytes. The page table is: page 0 → frame 5, page 1 → frame 2, page 2 → frame 7, page 3 → frame 1. Find the physical addresses for the logical addresses 2148, 3500 and 5000.
2148 = 2 × 1024 + 100: page 2, offset 100. Frame 7: 7 × 1024 + 100 = **7268**.
3500 = 3 × 1024 + 428: page 3, offset 428. Frame 1: 1024 + 428 = **1452**.
5000 = 4 × 1024 + 904: page 4 is not in the page table, so there is a **trap**.
:::

:::note Example 6 (number of bits)
A logical address space of 256 pages of 4 KB each is mapped onto 64 frames. How many bits are in the logical and in the physical address?
Offset: 4 KB = 2^{12}, so 12 bits. Page number: 256 = 2^{8}, 8 bits. Logical address: 8 + 12 = **20 bits**. Frame number: 64 = 2^{6}, 6 bits. Physical address: 6 + 12 = **18 bits**.
:::

**Fragmentation.** Paging has **no external fragmentation**, but some **internal fragmentation**, because the last frame may not be full. On average half a page per process is lost.

:::note Example 7 (internal fragmentation)
The page size is 2048 bytes and a process needs 19432 bytes. How many frames are allocated and how much is wasted?
19432 = 9 × 2048 + 1000. So 9 pages are full and 1000 bytes need another page: **10 frames**. Wasted: 2048 − 1000 = **1048 bytes**.
:::

The OS keeps a **frame table** with one entry for each physical frame: whether it is free or allocated, and to which page of which process. It also keeps a copy of the page table of each process, so paging increases the context-switch time.

## 4.4.2 Hardware support and the TLB

If the page table is small, it can be kept in **registers**. For large tables it is kept in **main memory**, and a **page-table base register (PTBR)** points to it. Then **two memory accesses** are needed for a byte: one for the page-table entry and one for the byte. This slows memory by a factor of 2.

The standard solution is a small, fast hardware cache, the **translation look-aside buffer (TLB)**. It is an associative memory with typically 64 to 1024 entries. Each entry has a **key (page number)** and a **value (frame number)**. All keys are compared at the same time.

- **TLB hit:** the page number is found, and the frame number is available immediately.
- **TLB miss:** the page table in memory must be used. The page and frame numbers are then added to the TLB.
- If the TLB is full, an entry is replaced (LRU, random). Some entries are **wired down** and cannot be removed.
- Some TLBs store an **address-space identifier (ASID)** in each entry, which identifies the process. Otherwise the TLB must be **flushed** at every context switch.

:::fig Paging hardware with a TLB
type: draw
size: 460 137
poly 13 98 59 98 59 124 13 124 thin fill=pink
text 36 108.1 "CPU" center bold size=8
poly 90 102 122 102 122 120 90 120 thin fill=blue
text 106 108.3 "p" center bold size=7.6
poly 122 102 154 102 154 120 122 120 thin fill=cream
text 138 108.3 "d" center bold size=7.6
arrow 60 111 89 111 navy
poly 165 62 255 62 255 96 165 96 thin fill=white
text 188 86.4 "page" center size=6.4
text 232 86.4 "frame" center size=6.4
poly 166 67 210 67 210 79 166 79 thin fill=blue
text 188 70.5 "p" center size=7
poly 210 67 254 67 254 79 210 79 thin fill=green
text 232 70.5 "f" center size=7
text 260 90.4 "TLB" left bold size=7.6
poly 175 7 245 7 245 43 175 43 thin fill=white
poly 175 19 245 19 245 31 175 31 thin fill=green
text 210 22.5 "f" center size=7
text 250 12.4 "page table (in memory)" left bold size=7
poly 296 70 328 70 328 88 296 88 thin fill=green
text 312 76.3 "f" center bold size=7.6
poly 328 70 360 70 360 88 328 88 thin fill=cream
text 344 76.3 "d" center bold size=7.6
arrow 361 79 386 79 navy
poly 388 27 452 27 452 107 388 107 thin fill=grey
text 420 68.7 "physical" center bold size=7.2
text 420 60.1 "memory" center bold size=7.2
pline 106 101 106 73 navy
arrow 106 73 165 73 navy
pline 106 73 106 25 red
arrow 106 25 174 25 red
arrow 255 73 295 76 navy
text 276 64.4 "TLB hit" center bold size=6.8
text 110 44.4 "TLB miss" left bold size=6.8
pline 246 25 312 25 red
arrow 312 25 312 69 red
pline 138 120.5 138 131 344 131 navy
arrow 344 131 344 89 navy
:::

The percentage of times that a page number is found in the TLB is the **hit ratio**.

**Effective access time (EAT) = h (t + m) + (1 − h)(t + 2m)**, where h = hit ratio, t = time to search the TLB, m = memory-access time.

:::note Example 8 (effective access time with a TLB)
The TLB search takes 20 ns and a memory access 100 ns. Find the effective access time for the hit ratios 80% and 98%.
Hit: 20 + 100 = 120 ns. Miss: 20 + 100 + 100 = 220 ns.
80%: 0.80 × 120 + 0.20 × 220 = 96 + 44 = **140 ns** (40% slower than 100 ns).
98%: 0.98 × 120 + 0.02 × 220 = 117.6 + 4.4 = **122 ns** (22% slower).
:::

## 4.4.3 Protection and shared pages

**Protection bits** with each frame are kept in the page table: read-write, read-only or execute-only. An attempt to write to a read-only page causes a trap. A **valid-invalid bit** is attached to each entry:

- **valid (v):** the page is in the logical address space of the process and is legal;
- **invalid (i):** the page is not in the logical address space.

Some systems have a **page-table length register (PTLR)** for the size of the page table. It is checked against every logical address.

**Shared pages.** Paging makes it possible to share common code. **Reentrant (pure) code** never changes during execution, so several processes can execute the same code at the same time. Each has its own registers and data.

:::note Example 9 (shared pages)
40 users run a text editor with 150 KB of code and 50 KB of data for each user. How much memory is needed without and with sharing of the code?
Without sharing: 40 × (150 + 50) = **8000 KB**. With sharing: 150 + 40 × 50 = **2150 KB**.
:::

:::fig Sharing of code in a paging environment
type: draw
size: 460 135.4
text 60 123.4 "process P1" center bold size=7.2
poly 21 99 67 99 67 117 21 117 thin fill=grey
text 44 105.6 "ed 1" center size=6.8
poly 21 81 67 81 67 99 21 99 thin fill=grey
text 44 87.6 "ed 2" center size=6.8
poly 21 63 67 63 67 81 21 81 thin fill=grey
text 44 69.6 "ed 3" center size=6.8
poly 21 45 67 45 67 63 21 63 thin fill=blue
text 44 51.6 "data 1" center size=6.8
poly 76 99 100 99 100 117 76 117 thin fill=white
text 88 105.6 "3" center bold size=6.8
poly 76 81 100 81 100 99 76 99 thin fill=white
text 88 87.6 "4" center bold size=6.8
poly 76 63 100 63 100 81 76 81 thin fill=white
text 88 69.6 "6" center bold size=6.8
poly 76 45 100 45 100 63 76 63 thin fill=white
text 88 51.6 "1" center bold size=6.8
text 88 37.4 "page table" center italic size=6.2
text 175 123.4 "process P2" center bold size=7.2
poly 136 99 182 99 182 117 136 117 thin fill=grey
text 159 105.6 "ed 1" center size=6.8
poly 136 81 182 81 182 99 136 99 thin fill=grey
text 159 87.6 "ed 2" center size=6.8
poly 136 63 182 63 182 81 136 81 thin fill=grey
text 159 69.6 "ed 3" center size=6.8
poly 136 45 182 45 182 63 136 63 thin fill=cream
text 159 51.6 "data 2" center size=6.8
poly 191 99 215 99 215 117 191 117 thin fill=white
text 203 105.6 "3" center bold size=6.8
poly 191 81 215 81 215 99 191 99 thin fill=white
text 203 87.6 "4" center bold size=6.8
poly 191 63 215 63 215 81 191 81 thin fill=white
text 203 69.6 "6" center bold size=6.8
poly 191 45 215 45 215 63 191 63 thin fill=white
text 203 51.6 "7" center bold size=6.8
text 203 37.4 "page table" center italic size=6.2
text 290 123.4 "process P3" center bold size=7.2
poly 251 99 297 99 297 117 251 117 thin fill=grey
text 274 105.6 "ed 1" center size=6.8
poly 251 81 297 81 297 99 251 99 thin fill=grey
text 274 87.6 "ed 2" center size=6.8
poly 251 63 297 63 297 81 251 81 thin fill=grey
text 274 69.6 "ed 3" center size=6.8
poly 251 45 297 45 297 63 251 63 thin fill=green
text 274 51.6 "data 3" center size=6.8
poly 306 99 330 99 330 117 306 117 thin fill=white
text 318 105.6 "3" center bold size=6.8
poly 306 81 330 81 330 99 306 99 thin fill=white
text 318 87.6 "4" center bold size=6.8
poly 306 63 330 63 330 81 306 81 thin fill=white
text 318 69.6 "6" center bold size=6.8
poly 306 45 330 45 330 63 306 63 thin fill=white
text 318 51.6 "2" center bold size=6.8
text 318 37.4 "page table" center italic size=6.2
poly 380 105 440 105 440 119 380 119 thin fill=white
text 376 109.4 "0" right size=6.8
poly 380 91 440 91 440 105 380 105 thin fill=blue
text 410 95.6 "data 1" center size=6.8
text 376 95.4 "1" right size=6.8
poly 380 77 440 77 440 91 380 91 thin fill=green
text 410 81.6 "data 3" center size=6.8
text 376 81.4 "2" right size=6.8
poly 380 63 440 63 440 77 380 77 thin fill=grey
text 410 67.6 "ed 1" center size=6.8
text 376 67.4 "3" right size=6.8
poly 380 49 440 49 440 63 380 63 thin fill=grey
text 410 53.6 "ed 2" center size=6.8
text 376 53.4 "4" right size=6.8
poly 380 35 440 35 440 49 380 49 thin fill=white
text 376 39.4 "5" right size=6.8
poly 380 21 440 21 440 35 380 35 thin fill=grey
text 410 25.6 "ed 3" center size=6.8
text 376 25.4 "6" right size=6.8
poly 380 7 440 7 440 21 380 21 thin fill=cream
text 410 11.6 "data 2" center size=6.8
text 376 11.4 "7" right size=6.8
text 410 123.4 "memory" center bold size=7.2
text 175 15.4 "one copy of the editor code (ed 1, ed 2, ed 3) serves all" center italic size=7
:::

# 4.5 Structure of the Page Table

:::note Example 10 (size of a page table)
A system has 32-bit logical addresses, a page size of 4 KB and entries of 4 bytes. How large is the page table of a process?
Entries: 2^{32}/2^{12} = 2^{20} (about 1 million). Size: 2^{20} × 4 bytes = **4 MB** for each process. We do not want to allocate it contiguously in memory, so the table must be divided.
:::

**1. Hierarchical paging.** The page table itself is **paged** (two-level paging). For a 32-bit address with 4 KB pages, the page number of 20 bits is divided into a 10-bit **p1** (index into the outer page table) and a 10-bit **p2** (index into the page of the page table), with a 12-bit offset d. Because address translation works from the outer page table inward, it is called a **forward-mapped page table**. For 64-bit systems even three or four levels are not enough, so hierarchical page tables are generally not suitable.

:::fig Address translation for a two-level 32-bit paging architecture
type: draw
size: 460 126
poly 40 92.6 80 92.6 80 110.6 40 110.6 thin fill=pink
text 60 98.9 "p1" center bold size=7.4
poly 80 92.6 120 92.6 120 110.6 80 110.6 thin fill=blue
text 100 98.9 "p2" center bold size=7.4
poly 120 92.6 170 92.6 170 110.6 120 110.6 thin fill=cream
text 145 98.9 "d" center bold size=7.4
text 60 114 "10 bits" center size=6.6
text 100 114 "10 bits" center size=6.6
text 145 114 "12 bits" center size=6.6
poly 100 17.6 160 17.6 160 73.6 100 73.6 thin fill=white
poly 100 38.6 160 38.6 160 52.6 100 52.6 thin fill=pink
text 130 7 "outer page table" center bold size=7
poly 230 17.6 290 17.6 290 73.6 230 73.6 thin fill=white
poly 230 38.6 290 38.6 290 52.6 230 52.6 thin fill=blue
text 260 7 "page of page table" center bold size=7
poly 365 17.6 425 17.6 425 73.6 365 73.6 thin fill=white
poly 365 38.6 425 38.6 425 52.6 365 52.6 thin fill=cream
text 395 7 "4 KB page (frame)" center bold size=7
pline 60 91.6 60 45.6 navy
arrow 60 45.6 99 45.6 navy
text 80 49 "p1" center size=6.6
arrow 161 45.6 229 45.6 navy
pline 100 91.6 100 83.6 205 83.6 205 51.6 navy
arrow 205 51.6 229 51.6 navy
text 212 65 "p2" left size=6.6
arrow 291 45.6 364 45.6 navy
pline 145 91.6 145 87.6 335 87.6 335 51.6 navy
arrow 335 51.6 364 51.6 navy
text 342 65 "d" left size=6.6
:::

**2. Hashed page tables.** They are common for address spaces **larger than 32 bits**. The virtual page number is hashed into a hash table. Each entry has a **linked list** of the elements that hash to the same place. An element has three fields: the virtual page number, the frame number and a pointer to the next element. The virtual page number is compared with field 1 of the elements until a match is found.

:::fig Hashed page table
type: draw
size: 460 125.6
poly 33 84.6 67 84.6 67 102.6 33 102.6 thin fill=blue
text 50 90.9 "p" center bold size=7.4
poly 67 84.6 101 84.6 101 102.6 67 102.6 thin fill=cream
text 84 90.9 "d" center bold size=7.4
text 46 106 "virtual address" center italic size=6.6
circle 50 45.6 16
text 50 47.7 "hash" center size=6
text 50 39.1 "function" center size=6
arrow 50 83.6 50 62.6 navy
poly 120 17.6 160 17.6 160 73.6 120 73.6 thin fill=white
poly 120 38.6 160 38.6 160 52.6 120 52.6 thin fill=grey
text 140 7 "" center size=6
text 140 77 "hash table" center bold size=6.8
arrow 67 45.6 119 45.6 navy
poly 180 37.6 200 37.6 200 53.6 180 53.6 thin fill=pink
text 190 43 "q" center bold size=7.2
poly 200 37.6 220 37.6 220 53.6 200 53.6 thin fill=white
text 210 43 "s" center bold size=7.2
poly 220 37.6 240 37.6 240 53.6 220 53.6 thin fill=grey
poly 270 37.6 290 37.6 290 53.6 270 53.6 thin fill=blue
text 280 43 "p" center bold size=7.2
poly 290 37.6 310 37.6 310 53.6 290 53.6 thin fill=green
text 300 43 "r" center bold size=7.2
poly 310 37.6 330 37.6 330 53.6 310 53.6 thin fill=grey
arrow 161 45.6 179 45.6 navy
arrow 230 45.6 269 45.6 navy
pline 300 54.6 300 93.6 navy
arrow 300 93.6 345 93.6 navy
poly 346 84.6 380 84.6 380 102.6 346 102.6 thin fill=green
text 363 90.9 "r" center bold size=7.4
poly 380 84.6 414 84.6 414 102.6 380 102.6 thin fill=cream
text 397 90.9 "d" center bold size=7.4
text 356 106 "physical address" center italic size=6.6
text 210 23 "no match: go on" center size=6.8
text 300 23 "match: frame r" center size=6.8
pline 84 103.1 84 119.6 397 119.6 navy
arrow 397 119.6 397 103.4 navy
:::

**3. Inverted page tables.** There is **one page table for the whole system**, with **one entry for each frame** of real memory. An entry holds the **process-id and the page number** of the page stored in that frame. A virtual address is <process-id, page number, offset>. The table is searched for a match. If it is found at entry i, the physical address is <i, offset>.

- Advantage: it **decreases the memory** needed to store the page tables.
- Disadvantages: the search takes **more time** (a hash table helps), and shared memory is difficult to implement.

:::fig Inverted page table
type: draw
size: 460 107
poly 16 64 64 64 64 90 16 90 thin fill=pink
text 40 74.1 "CPU" center bold size=8
poly 89 68 119 68 119 86 89 86 thin fill=blue
text 104 74.5 "pid" center bold size=7
poly 119 68 149 68 149 86 119 86 thin fill=blue
text 134 74.3 "p" center bold size=7.4
poly 149 68 179 68 179 86 149 86 thin fill=cream
text 164 74.3 "d" center bold size=7.4
arrow 65 77 88 77 navy
poly 162 7 238 7 238 51 162 51 thin fill=white
poly 162 20.5 200 20.5 200 33.5 162 33.5 thin fill=blue
text 181 24.6 "pid" center size=6.8
poly 200 20.5 238 20.5 238 33.5 200 33.5 thin fill=blue
text 219 24.6 "p" center size=6.8
text 244 10.4 "inverted page table (one entry for each frame)" left bold size=7
pline 119 67 119 27 navy
arrow 119 27 161 27 navy
text 114 40.4 "search" right italic size=6.8
text 246 36.4 "entry i" left size=6.8
pline 239 27 290 27 navy
arrow 290 27 290 67.5 navy
poly 275 68 305 68 305 86 275 86 thin fill=green
text 290 74.3 "i" center bold size=7.4
poly 305 68 335 68 335 86 305 86 thin fill=cream
text 320 74.3 "d" center bold size=7.4
arrow 336 77 369 77 navy
poly 370 43 440 43 440 99 370 99 thin fill=grey
text 405 72.7 "physical" center bold size=7.2
text 405 64.1 "memory" center bold size=7.2
pline 164 86.5 164 101 320 101 navy
arrow 320 101 320 86.8 navy
:::

# 4.6 Segmentation

Users do not think of memory as a linear array of bytes. They see a program as a **collection of variable-sized segments**: main program, functions, stack, symbol table. **Segmentation** is a memory-management scheme that supports this user view.

A logical address is the two-tuple **<segment number s, offset d>**. A **segment table** maps it to a physical address. Each entry has:

- **segment base:** the starting physical address of the segment;
- **segment limit:** the length of the segment.

The offset d must be between 0 and the limit. If not, there is a trap (addressing beyond the end of the segment). If it is legal, it is added to the base.

:::fig Segmentation hardware
type: draw
size: 460 114.6
poly 16 30.6 64 30.6 64 56.6 16 56.6 thin fill=pink
text 40 40.7 "CPU" center bold size=8
poly 89 34.6 119 34.6 119 52.6 89 52.6 thin fill=blue
text 104 40.9 "s" center bold size=7.4
poly 119 34.6 149 34.6 149 52.6 119 52.6 thin fill=cream
text 134 40.9 "d" center bold size=7.4
arrow 65 43.6 88 43.6 navy
poly 125 82.6 215 82.6 215 108.6 125 108.6 thin fill=white
poly 125 86.6 169 86.6 169 100.6 125 100.6 thin fill=pink
text 147 91.1 "limit" center size=7
poly 171 86.6 215 86.6 215 100.6 171 100.6 thin fill=green
text 193 91.1 "base" center size=7
text 222 101 "segment table" left bold size=7
pline 104 53.6 104 93.6 navy
arrow 104 93.6 123 93.6 navy
text 99 71 "s" right size=7
poly 188 31.6 232 31.6 232 55.6 188 55.6 thin fill=cream
text 210 40.4 "<" center bold size=9
arrow 150 43.6 187 43.6 navy
pline 150 85.6 150 65.6 200 65.6 navy
arrow 200 65.6 200 56.6 navy
circle 310 43.6 10
text 310 41 "+" center bold size=9
arrow 233 43.6 299 43.6 navy
text 262 47 "yes" center size=6.8
pline 216 93.6 310 93.6 navy
arrow 310 93.6 310 54.6 navy
arrow 210 30.6 210 16.6 navy
text 215 22 "no" left size=6.8
text 210 7 "trap: addressing error" center bold size=7.2
arrow 321 43.6 364 43.6 navy
poly 365 19.6 445 19.6 445 79.6 365 79.6 thin fill=grey
text 405 51.2 "physical" center bold size=7.4
text 405 42.6 "memory" center bold size=7.4
:::

:::note Example 11 (segmentation)
| Segment | Limit | Base |
|---|---|---|
| 0 | 800 | 2200 |
| 1 | 300 | 5000 |
| 2 | 500 | 3500 |
| 3 | 1200 | 6100 |
Find the physical addresses of (2, 53), (3, 852), (0, 1222) and (1, 300).
(2, 53): 53 < 500, so 3500 + 53 = **3553**.
(3, 852): 852 < 1200, so 6100 + 852 = **6952**.
(0, 1222): 1222 ≥ 800, so **trap**.
(1, 300): the legal offsets are 0 to 299, so **trap**.
:::

:::fig Example of segmentation (table of Example 11)
type: draw
size: 460 157.6
text 80 145.6 "logical address space" center bold size=7.2
text 230 145.6 "segment table" center bold size=7.2
text 385 145.6 "physical memory" center bold size=7.2
poly 20 108.2 80 108.2 80 132.2 20 132.2 thin fill=blue
text 50 122.2 "main" center size=6.4
text 50 113.6 "(segment 0)" center size=6.4
poly 82 80.2 142 80.2 142 104.2 82 104.2 thin fill=cream
text 112 94.2 "function" center size=6.4
text 112 85.6 "(segment 1)" center size=6.4
poly 20 52.2 80 52.2 80 76.2 20 76.2 thin fill=green
text 50 66.2 "stack" center size=6.4
text 50 57.6 "(segment 2)" center size=6.4
poly 82 24.2 142 24.2 142 48.2 82 48.2 thin fill=pink
text 112 38.2 "symbol table" center size=6.4
text 112 29.6 "(segment 3)" center size=6.4
text 212 129.6 "limit" center italic size=6.8
text 252 129.6 "base" center italic size=6.8
text 186 115.6 "0" right size=7
poly 192 109.2 232 109.2 232 127.2 192 127.2 thin fill=blue
text 212 115.7 "800" center size=7
poly 232 109.2 272 109.2 272 127.2 232 127.2 thin fill=blue
text 252 115.7 "2200" center size=7
text 186 97.6 "1" right size=7
poly 192 91.2 232 91.2 232 109.2 192 109.2 thin fill=cream
text 212 97.7 "300" center size=7
poly 232 91.2 272 91.2 272 109.2 232 109.2 thin fill=cream
text 252 97.7 "5000" center size=7
text 186 79.6 "2" right size=7
poly 192 73.2 232 73.2 232 91.2 192 91.2 thin fill=green
text 212 79.7 "500" center size=7
poly 232 73.2 272 73.2 272 91.2 232 91.2 thin fill=green
text 252 79.7 "3500" center size=7
text 186 61.6 "3" right size=7
poly 192 55.2 232 55.2 232 73.2 192 73.2 thin fill=pink
text 212 61.7 "1200" center size=7
poly 232 55.2 272 55.2 272 73.2 232 73.2 thin fill=pink
text 252 61.7 "6100" center size=7
poly 345 7 425 7 425 136.2 345 136.2 thin fill=white
poly 345 112.7 425 112.7 425 131.5 345 131.5 thin fill=blue
text 385 119.7 "segment 0" center size=6.6
text 430 127.9 "2200" left size=6.2
arrow 273 118.2 343 122.1 navy
poly 345 58.6 425 58.6 425 65.7 345 65.7 thin fill=cream
text 385 60.2 "segment 1" center size=5.6
text 430 62.1 "5000" left size=6.2
arrow 273 100.2 343 62.2 navy
poly 345 89.2 425 89.2 425 101 345 101 thin fill=green
text 385 92.7 "segment 2" center size=6.6
text 430 97.4 "3500" left size=6.2
arrow 273 82.2 343 95.1 navy
poly 345 11.7 425 11.7 425 39.9 345 39.9 thin fill=pink
text 385 23.4 "segment 3" center size=6.6
text 430 36.3 "6100" left size=6.2
arrow 273 64.2 343 25.8 navy
:::

| Point | Paging | Segmentation |
|---|---|---|
| Size of the blocks | Fixed; decided by the hardware | Variable; decided by the program |
| Visible to the programmer | No | Yes |
| Fragmentation | Internal | External |
| Address | Page number, offset (one number split by the hardware) | Segment number, offset (two values) |
| Table entry | Frame number | Base and limit |
| Sharing and protection | By pages | Easier, by logical units |

# 4.7 Virtual Memory: Background

**Virtual memory** is a technique that allows the execution of processes that are **not completely in memory**. The entire program is often not needed:

- code for unusual error conditions is almost never executed;
- arrays and tables are often given more memory than they need;
- some options and features are used rarely.

**Benefits:**

1. A program is **no longer limited by the amount of physical memory**.
2. More programs can run at the same time, with an increase in CPU utilization and throughput.
3. Less I/O is needed to load or swap programs, so each program runs faster.

Virtual memory **separates logical memory** as seen by users **from physical memory**. The **virtual address space** is the logical view of how a process is stored. The large hole between the heap and the stack is part of it (a **sparse** address space). Virtual memory also allows files and memory to be shared (shared libraries) and speeds up process creation.

:::fig Virtual memory that is larger than physical memory
type: draw
size: 460 142.4
text 80 130.4 "virtual memory" center bold size=7.2
text 210 130.4 "memory map" center bold size=7.2
text 320 130.4 "physical memory" center bold size=7.2
poly 40 107 120 107 120 127 40 127 thin fill=blue
text 80 114.5 "page 0" center size=7
poly 40 87 120 87 120 107 40 107 thin fill=cream
text 80 94.5 "page 1" center size=7
poly 40 67 120 67 120 87 40 87 thin fill=green
text 80 74.5 "page 2" center size=7
poly 40 47 120 47 120 67 40 67 thin fill=pink
text 80 54.5 "page 3" center size=7
poly 40 27 120 27 120 47 40 47 thin fill=white
text 80 34.5 "..." center size=7
poly 40 7 120 7 120 27 40 27 thin fill=grey
text 80 14.5 "page v" center size=7
poly 180 17 240 17 240 117 180 117 thin fill=white
poly 282 37 358 37 358 117 282 117 thin fill=white
poly 282 89 358 89 358 105 282 105 thin fill=green
text 320 94.5 "page 2" center size=7
poly 282 57 358 57 358 73 282 73 thin fill=blue
text 320 62.5 "page 0" center size=7
arrow 121 117 179 103 navy
arrow 241 99 281 67 navy
arrow 121 77 179 79 navy
arrow 241 81 281 96 navy
ellipse 420 109 24 7 thin
line 396 109 396 39 navy
line 444 109 444 39 navy
ellipse 420 39 24 7 thin
text 420 71.4 "disk" center bold size=7.4
arrow 359 77 394 77 navy
arrow 394 69 359 69 navy
:::

# 4.8 Demand Paging

Pages are loaded **only when they are demanded** during execution. Pages that are never accessed are never loaded. A demand-paging system is like a paging system with swapping. A **lazy swapper** never swaps a page into memory unless it is needed. A swapper that deals with pages is called a **pager**.

The **valid-invalid bit** is used here as follows: **valid** means that the page is legal and in memory; **invalid** means that the page is either not legal, or legal but on the disk. Access to a page marked invalid causes a **page fault**.

**Steps in handling a page fault:**

1. Check an internal table to see if the reference was valid.
2. If it was invalid, terminate the process. If it was valid but the page is not in memory, page it in.
3. Find a free frame.
4. Schedule a disk operation to read the page into the frame.
5. When the read is complete, modify the internal table and the page table.
6. Restart the instruction that was interrupted by the trap.

:::fig Steps in handling a page fault
type: draw
size: 460 168.6
poly 25 87.6 95 87.6 95 117.6 25 117.6 thin fill=blue
text 60 104.4 "load M" center size=7
text 60 95.8 "(instruction)" center size=7
poly 175 82.6 245 82.6 245 122.6 175 122.6 thin fill=cream
text 210 104.4 "page table" center size=7
text 210 95.8 "entry: i" center size=7
poly 275 138.6 385 138.6 385 162.6 275 162.6 thin fill=pink
text 330 147.9 "operating system" center bold size=7.4
poly 315 18.6 425 18.6 425 62.6 315 62.6 thin fill=grey
poly 318 30.6 362 30.6 362 50.6 318 50.6 thin fill=green
text 340 38.5 "free frame" center size=5.8
text 370 7 "" center size=6
text 397 38 "memory" center size=6.8
ellipse 425 128.6 22 6 thin
line 403 128.6 403 94.6 navy
line 447 128.6 447 94.6 navy
ellipse 425 94.6 22 6 thin
text 425 109 "disk page" center size=6.6
arrow 96 102.6 174 102.6 navy
text 135 107 "(1) reference" center size=6.6
arrow 224 123.6 282 139.6 navy
text 236 138 "(2) trap" center size=6.6
arrow 386 147.6 410 135.6 navy
text 338 128 "(3) page is on the disk" center size=6.6
pline 425 87.6 425 72.6 345 72.6 navy
arrow 345 72.6 345 51.6 navy
text 372 76 "(4) bring in the page" center size=6.6
pline 317 40.6 210 40.6 navy
arrow 210 40.6 210 81.6 navy
text 262 45 "(5) reset the page table" center size=6.6
pline 174 90.6 135 90.6 135 70.6 60 70.6 navy
arrow 60 70.6 60 86.6 navy
text 100 59 "(6) restart the instruction" center size=6.6
:::

- **Pure demand paging:** start a process with **no pages in memory**. Never bring a page into memory until it is required.
- **Locality of reference** gives a reasonable performance: programs tend to use a small set of pages at a time.
- **Hardware needed:** a page table with a valid-invalid bit, and secondary memory (**swap space**). A crucial requirement is the ability to **restart any instruction** after a page fault.

**Performance.** Let p be the probability of a page fault, 0 ≤ p ≤ 1, and ma the memory-access time.

**Effective access time = (1 − p) × ma + p × page-fault time**

The page-fault time has three major parts: service the page-fault interrupt; **read in the page** (the largest part); restart the process.

:::note Example 12 (effective access time of demand paging)
Memory access: 100 ns. Average page-fault service time: 5 ms. (a) Find the effective access time if one access in 1000 causes a page fault. (b) Which page-fault rate keeps the slowdown below 10%?
EAT = (1 − p) × 100 + p × 5000000 = 100 + 4999900 p (in ns).
(a) p = 0.001: EAT = 100 + 4999.9 = 5099.9 ns, about **5.1 μs**. The computer is slowed down by a factor of 51.
(b) 110 > 100 + 4999900 p, so p < 10/4999900 = **0.000002**: fewer than one access in about 500000 may cause a fault.
:::

# 4.9 Copy-on-Write

`fork()` creates a child as a duplicate of its parent. Many children call `exec()` immediately, so copying the address space of the parent may be unnecessary. With **copy-on-write**, the parent and the child at first **share the same pages**. These pages are marked as copy-on-write: **if either process writes to a shared page, a copy of that page is created**. Only the modified pages are copied.

:::fig Copy-on-write
type: draw
size: 460 111.6
poly 12 43.6 58 43.6 58 99.6 12 99.6 thin fill=blue
text 35 68.9 "P1" center bold size=7.6
poly 172 43.6 218 43.6 218 99.6 172 99.6 thin fill=cream
text 195 68.9 "P2" center bold size=7.6
poly 87 89.6 143 89.6 143 105.6 87 105.6 thin fill=grey
text 115 95.1 "page A" center size=7
arrow 172 89.6 144 97.6 navy
poly 87 67.6 143 67.6 143 83.6 87 83.6 thin fill=grey
text 115 73.1 "page B" center size=7
arrow 172 75.6 144 75.6 navy
poly 87 45.6 143 45.6 143 61.6 87 61.6 thin fill=grey
text 115 51.1 "page C" center size=7
arrow 172 61.6 144 53.6 navy
arrow 58 89.6 86 97.6 navy
arrow 58 75.6 86 75.6 navy
arrow 58 61.6 86 53.6 navy
text 115 7 "(a) before P1 writes" center bold size=7.2
poly 242 43.6 288 43.6 288 99.6 242 99.6 thin fill=blue
text 265 68.9 "P1" center bold size=7.6
poly 402 43.6 448 43.6 448 99.6 402 99.6 thin fill=cream
text 425 68.9 "P2" center bold size=7.6
poly 317 89.6 373 89.6 373 105.6 317 105.6 thin fill=grey
text 345 95.1 "page A" center size=7
arrow 402 89.6 374 97.6 navy
poly 317 67.6 373 67.6 373 83.6 317 83.6 thin fill=grey
text 345 73.1 "page B" center size=7
arrow 402 75.6 374 75.6 navy
poly 317 45.6 373 45.6 373 61.6 317 61.6 thin fill=grey
text 345 51.1 "page C" center size=7
arrow 402 61.6 374 53.6 navy
arrow 288 89.6 316 97.6 navy
arrow 288 75.6 316 75.6 navy
poly 317 23.6 373 23.6 373 39.6 317 39.6 thin fill=green
text 345 29.2 "copy of C" center size=6.8
arrow 288 55.6 316 34.6 red
text 345 7 "(b) after P1 modifies page C" center bold size=7.2
:::

- It is used by Windows, Linux and Solaris.
- The free pages for the copies come from a **pool**. They are allocated by **zero-fill-on-demand**: they are zeroed out before they are allocated, which erases the previous contents.
- `vfork()` (virtual memory fork) does not use copy-on-write. The parent is suspended and the child uses the address space of the parent. It is meant for a child that calls `exec()` at once.

# 4.10 Page Replacement

If the degree of multiprogramming is increased, memory is **over-allocated**. A page fault may occur when there are **no free frames**. The most common solution is **page replacement**: find a frame that is not being used and free it.

**Page-fault service routine with page replacement**

1. Find the location of the desired page on the disk.
2. Find a free frame. If there is none, use a page-replacement algorithm to select a **victim frame**. Write the victim to the disk and change the page and frame tables.
3. Read the desired page into the newly freed frame. Change the page and frame tables.
4. Restart the user process.

:::fig Page replacement
type: draw
size: 460 109
poly 35 19.6 165 19.6 165 79.6 35 79.6 thin fill=white
text 78 85 "frame" center italic size=6.8
text 122 85 "valid" center italic size=6.8
poly 36 51.6 100 51.6 100 75.6 36 75.6 thin fill=pink
text 68 60.9 "0" center bold size=7.4
poly 100 51.6 164 51.6 164 75.6 100 75.6 thin fill=pink
text 132 60.9 "i" center bold size=7.4
poly 36 23.6 100 23.6 100 47.6 36 47.6 thin fill=green
text 68 32.9 "f" center bold size=7.4
poly 100 23.6 164 23.6 164 47.6 100 47.6 thin fill=green
text 132 32.9 "v" center bold size=7.4
text 100 7 "page table" center bold size=7.2
poly 260 7.6 320 7.6 320 91.6 260 91.6 thin fill=white
poly 260 39.6 320 39.6 320 59.6 260 59.6 thin fill=green
text 290 51.5 "frame f" center size=6.8
text 290 42.9 "(victim)" center size=6.8
text 290 97 "memory" center bold size=7.2
ellipse 415 83.6 24 7 thin
line 391 83.6 391 19.6 navy
line 439 83.6 439 19.6 navy
ellipse 415 19.6 24 7 thin
text 415 49 "disk" center bold size=7.4
arrow 321 57.6 389 63.6 navy
text 355 67 "(1) victim out" center size=6.6
arrow 389 37.6 321 43.6 navy
text 355 28 "(3) page in" center size=6.6
text 202 69 "(2) victim: invalid" center size=6.6
arrow 258 61.6 166 65.6 navy
text 208 23 "(4) new page: f, valid" center size=6.6
arrow 258 39.6 166 36.6 navy
:::

Two page transfers are needed if no frame is free. A **modify bit (dirty bit)** reduces this overhead. It is set by the hardware when a page is written. If the bit is not set, the page is unchanged and need **not be written** to the disk.

We evaluate an algorithm by running it on a string of memory references, the **reference string**, and counting the page faults. All examples below use **3 frames** and the reference string of 15 pages

**5, 2, 3, 5, 1, 0, 5, 0, 2, 1, 0, 5, 2, 0, 1**

## 4.10.1 FIFO page replacement

When a page must be replaced, the **oldest page** is chosen. It is easy to understand and program, but its performance is not always good: an old page may be in constant use.

:::fig FIFO page replacement: 12 page faults
type: draw
size: 460 95
text 76 83 "page" right bold size=7
text 76 43 "frames" right bold size=7
text 76 7 "fault" right bold size=7
text 92 83 "5" center bold size=7.6
poly 82 56.6 102 56.6 102 74.6 82 74.6 thin fill=pink
text 92 63 "5" center size=7.2
poly 82 38.6 102 38.6 102 56.6 82 56.6 thin fill=white
poly 82 20.6 102 20.6 102 38.6 82 38.6 thin fill=white
text 92 7 "F" center bold size=7.4
text 116 83 "2" center bold size=7.6
poly 106 56.6 126 56.6 126 74.6 106 74.6 thin fill=white
text 116 63 "5" center size=7.2
poly 106 38.6 126 38.6 126 56.6 106 56.6 thin fill=pink
text 116 45 "2" center size=7.2
poly 106 20.6 126 20.6 126 38.6 106 38.6 thin fill=white
text 116 7 "F" center bold size=7.4
text 140 83 "3" center bold size=7.6
poly 130 56.6 150 56.6 150 74.6 130 74.6 thin fill=white
text 140 63 "5" center size=7.2
poly 130 38.6 150 38.6 150 56.6 130 56.6 thin fill=white
text 140 45 "2" center size=7.2
poly 130 20.6 150 20.6 150 38.6 130 38.6 thin fill=pink
text 140 27 "3" center size=7.2
text 140 7 "F" center bold size=7.4
text 164 83 "5" center bold size=7.6
poly 154 56.6 174 56.6 174 74.6 154 74.6 thin fill=white
text 164 63 "5" center size=7.2
poly 154 38.6 174 38.6 174 56.6 154 56.6 thin fill=white
text 164 45 "2" center size=7.2
poly 154 20.6 174 20.6 174 38.6 154 38.6 thin fill=white
text 164 27 "3" center size=7.2
text 188 83 "1" center bold size=7.6
poly 178 56.6 198 56.6 198 74.6 178 74.6 thin fill=pink
text 188 63 "1" center size=7.2
poly 178 38.6 198 38.6 198 56.6 178 56.6 thin fill=white
text 188 45 "2" center size=7.2
poly 178 20.6 198 20.6 198 38.6 178 38.6 thin fill=white
text 188 27 "3" center size=7.2
text 188 7 "F" center bold size=7.4
text 212 83 "0" center bold size=7.6
poly 202 56.6 222 56.6 222 74.6 202 74.6 thin fill=white
text 212 63 "1" center size=7.2
poly 202 38.6 222 38.6 222 56.6 202 56.6 thin fill=pink
text 212 45 "0" center size=7.2
poly 202 20.6 222 20.6 222 38.6 202 38.6 thin fill=white
text 212 27 "3" center size=7.2
text 212 7 "F" center bold size=7.4
text 236 83 "5" center bold size=7.6
poly 226 56.6 246 56.6 246 74.6 226 74.6 thin fill=white
text 236 63 "1" center size=7.2
poly 226 38.6 246 38.6 246 56.6 226 56.6 thin fill=white
text 236 45 "0" center size=7.2
poly 226 20.6 246 20.6 246 38.6 226 38.6 thin fill=pink
text 236 27 "5" center size=7.2
text 236 7 "F" center bold size=7.4
text 260 83 "0" center bold size=7.6
poly 250 56.6 270 56.6 270 74.6 250 74.6 thin fill=white
text 260 63 "1" center size=7.2
poly 250 38.6 270 38.6 270 56.6 250 56.6 thin fill=white
text 260 45 "0" center size=7.2
poly 250 20.6 270 20.6 270 38.6 250 38.6 thin fill=white
text 260 27 "5" center size=7.2
text 284 83 "2" center bold size=7.6
poly 274 56.6 294 56.6 294 74.6 274 74.6 thin fill=pink
text 284 63 "2" center size=7.2
poly 274 38.6 294 38.6 294 56.6 274 56.6 thin fill=white
text 284 45 "0" center size=7.2
poly 274 20.6 294 20.6 294 38.6 274 38.6 thin fill=white
text 284 27 "5" center size=7.2
text 284 7 "F" center bold size=7.4
text 308 83 "1" center bold size=7.6
poly 298 56.6 318 56.6 318 74.6 298 74.6 thin fill=white
text 308 63 "2" center size=7.2
poly 298 38.6 318 38.6 318 56.6 298 56.6 thin fill=pink
text 308 45 "1" center size=7.2
poly 298 20.6 318 20.6 318 38.6 298 38.6 thin fill=white
text 308 27 "5" center size=7.2
text 308 7 "F" center bold size=7.4
text 332 83 "0" center bold size=7.6
poly 322 56.6 342 56.6 342 74.6 322 74.6 thin fill=white
text 332 63 "2" center size=7.2
poly 322 38.6 342 38.6 342 56.6 322 56.6 thin fill=white
text 332 45 "1" center size=7.2
poly 322 20.6 342 20.6 342 38.6 322 38.6 thin fill=pink
text 332 27 "0" center size=7.2
text 332 7 "F" center bold size=7.4
text 356 83 "5" center bold size=7.6
poly 346 56.6 366 56.6 366 74.6 346 74.6 thin fill=pink
text 356 63 "5" center size=7.2
poly 346 38.6 366 38.6 366 56.6 346 56.6 thin fill=white
text 356 45 "1" center size=7.2
poly 346 20.6 366 20.6 366 38.6 346 38.6 thin fill=white
text 356 27 "0" center size=7.2
text 356 7 "F" center bold size=7.4
text 380 83 "2" center bold size=7.6
poly 370 56.6 390 56.6 390 74.6 370 74.6 thin fill=white
text 380 63 "5" center size=7.2
poly 370 38.6 390 38.6 390 56.6 370 56.6 thin fill=pink
text 380 45 "2" center size=7.2
poly 370 20.6 390 20.6 390 38.6 370 38.6 thin fill=white
text 380 27 "0" center size=7.2
text 380 7 "F" center bold size=7.4
text 404 83 "0" center bold size=7.6
poly 394 56.6 414 56.6 414 74.6 394 74.6 thin fill=white
text 404 63 "5" center size=7.2
poly 394 38.6 414 38.6 414 56.6 394 56.6 thin fill=white
text 404 45 "2" center size=7.2
poly 394 20.6 414 20.6 414 38.6 394 38.6 thin fill=white
text 404 27 "0" center size=7.2
text 428 83 "1" center bold size=7.6
poly 418 56.6 438 56.6 438 74.6 418 74.6 thin fill=white
text 428 63 "5" center size=7.2
poly 418 38.6 438 38.6 438 56.6 418 56.6 thin fill=white
text 428 45 "2" center size=7.2
poly 418 20.6 438 20.6 438 38.6 418 38.6 thin fill=pink
text 428 27 "1" center size=7.2
text 428 7 "F" center bold size=7.4
:::

**Belady's anomaly:** for some algorithms the page-fault rate may **increase** as the number of allocated frames increases.

:::note Example 13 (Belady's anomaly)
Use FIFO for the reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 with 3 and with 4 frames.
With **3 frames there are 9 faults**, but with **4 frames there are 10 faults**. More memory gives more faults.
:::

:::fig Page-fault curve of FIFO for the string of Example 13
type: draw
size: 460 143.6
arrow 90 25.6 430 25.6 navy
arrow 90 25.6 90 137.6 navy
text 260 7 "number of frames" center size=7
text 60 79 "page" center size=7
text 60 69 "faults" center size=7
text 135 15 "1" center size=6.8
text 180 15 "2" center size=6.8
text 225 15 "3" center size=6.8
text 270 15 "4" center size=6.8
text 315 15 "5" center size=6.8
text 360 15 "6" center size=6.8
text 405 15 "7" center size=6.8
text 86 55 "4" right size=6.8
line 90 57.6 94 57.6 navy
text 86 87 "8" right size=6.8
line 90 89.6 94 89.6 navy
text 86 119 "12" right size=6.8
line 90 121.6 94 121.6 navy
pline 135.0 121.6 180.0 121.6 225.0 97.6 270.0 105.6 315.0 65.6 360.0 65.6 405.0 65.6 red thick
dot 135 121.6
text 138 127 "12" left bold size=7
dot 180 121.6
text 183 127 "12" left bold size=7
dot 225 97.6
text 228 103 "9" left bold size=7
dot 270 105.6
text 273 111 "10" left bold size=7
dot 315 65.6
text 318 71 "5" left bold size=7
dot 360 65.6
text 363 71 "5" left bold size=7
dot 405 65.6
text 408 71 "5" left bold size=7
:::

## 4.10.2 Optimal page replacement (OPT or MIN)

Replace the page that will **not be used for the longest period of time** in the future. It has the **lowest page-fault rate** of all algorithms and never suffers from Belady's anomaly. But it needs **future knowledge** of the reference string, so it is used mainly for comparison.

:::fig Optimal page replacement: 7 page faults
type: draw
size: 460 95
text 76 83 "page" right bold size=7
text 76 43 "frames" right bold size=7
text 76 7 "fault" right bold size=7
text 92 83 "5" center bold size=7.6
poly 82 56.6 102 56.6 102 74.6 82 74.6 thin fill=pink
text 92 63 "5" center size=7.2
poly 82 38.6 102 38.6 102 56.6 82 56.6 thin fill=white
poly 82 20.6 102 20.6 102 38.6 82 38.6 thin fill=white
text 92 7 "F" center bold size=7.4
text 116 83 "2" center bold size=7.6
poly 106 56.6 126 56.6 126 74.6 106 74.6 thin fill=white
text 116 63 "5" center size=7.2
poly 106 38.6 126 38.6 126 56.6 106 56.6 thin fill=pink
text 116 45 "2" center size=7.2
poly 106 20.6 126 20.6 126 38.6 106 38.6 thin fill=white
text 116 7 "F" center bold size=7.4
text 140 83 "3" center bold size=7.6
poly 130 56.6 150 56.6 150 74.6 130 74.6 thin fill=white
text 140 63 "5" center size=7.2
poly 130 38.6 150 38.6 150 56.6 130 56.6 thin fill=white
text 140 45 "2" center size=7.2
poly 130 20.6 150 20.6 150 38.6 130 38.6 thin fill=pink
text 140 27 "3" center size=7.2
text 140 7 "F" center bold size=7.4
text 164 83 "5" center bold size=7.6
poly 154 56.6 174 56.6 174 74.6 154 74.6 thin fill=white
text 164 63 "5" center size=7.2
poly 154 38.6 174 38.6 174 56.6 154 56.6 thin fill=white
text 164 45 "2" center size=7.2
poly 154 20.6 174 20.6 174 38.6 154 38.6 thin fill=white
text 164 27 "3" center size=7.2
text 188 83 "1" center bold size=7.6
poly 178 56.6 198 56.6 198 74.6 178 74.6 thin fill=white
text 188 63 "5" center size=7.2
poly 178 38.6 198 38.6 198 56.6 178 56.6 thin fill=white
text 188 45 "2" center size=7.2
poly 178 20.6 198 20.6 198 38.6 178 38.6 thin fill=pink
text 188 27 "1" center size=7.2
text 188 7 "F" center bold size=7.4
text 212 83 "0" center bold size=7.6
poly 202 56.6 222 56.6 222 74.6 202 74.6 thin fill=white
text 212 63 "5" center size=7.2
poly 202 38.6 222 38.6 222 56.6 202 56.6 thin fill=white
text 212 45 "2" center size=7.2
poly 202 20.6 222 20.6 222 38.6 202 38.6 thin fill=pink
text 212 27 "0" center size=7.2
text 212 7 "F" center bold size=7.4
text 236 83 "5" center bold size=7.6
poly 226 56.6 246 56.6 246 74.6 226 74.6 thin fill=white
text 236 63 "5" center size=7.2
poly 226 38.6 246 38.6 246 56.6 226 56.6 thin fill=white
text 236 45 "2" center size=7.2
poly 226 20.6 246 20.6 246 38.6 226 38.6 thin fill=white
text 236 27 "0" center size=7.2
text 260 83 "0" center bold size=7.6
poly 250 56.6 270 56.6 270 74.6 250 74.6 thin fill=white
text 260 63 "5" center size=7.2
poly 250 38.6 270 38.6 270 56.6 250 56.6 thin fill=white
text 260 45 "2" center size=7.2
poly 250 20.6 270 20.6 270 38.6 250 38.6 thin fill=white
text 260 27 "0" center size=7.2
text 284 83 "2" center bold size=7.6
poly 274 56.6 294 56.6 294 74.6 274 74.6 thin fill=white
text 284 63 "5" center size=7.2
poly 274 38.6 294 38.6 294 56.6 274 56.6 thin fill=white
text 284 45 "2" center size=7.2
poly 274 20.6 294 20.6 294 38.6 274 38.6 thin fill=white
text 284 27 "0" center size=7.2
text 308 83 "1" center bold size=7.6
poly 298 56.6 318 56.6 318 74.6 298 74.6 thin fill=white
text 308 63 "5" center size=7.2
poly 298 38.6 318 38.6 318 56.6 298 56.6 thin fill=pink
text 308 45 "1" center size=7.2
poly 298 20.6 318 20.6 318 38.6 298 38.6 thin fill=white
text 308 27 "0" center size=7.2
text 308 7 "F" center bold size=7.4
text 332 83 "0" center bold size=7.6
poly 322 56.6 342 56.6 342 74.6 322 74.6 thin fill=white
text 332 63 "5" center size=7.2
poly 322 38.6 342 38.6 342 56.6 322 56.6 thin fill=white
text 332 45 "1" center size=7.2
poly 322 20.6 342 20.6 342 38.6 322 38.6 thin fill=white
text 332 27 "0" center size=7.2
text 356 83 "5" center bold size=7.6
poly 346 56.6 366 56.6 366 74.6 346 74.6 thin fill=white
text 356 63 "5" center size=7.2
poly 346 38.6 366 38.6 366 56.6 346 56.6 thin fill=white
text 356 45 "1" center size=7.2
poly 346 20.6 366 20.6 366 38.6 346 38.6 thin fill=white
text 356 27 "0" center size=7.2
text 380 83 "2" center bold size=7.6
poly 370 56.6 390 56.6 390 74.6 370 74.6 thin fill=pink
text 380 63 "2" center size=7.2
poly 370 38.6 390 38.6 390 56.6 370 56.6 thin fill=white
text 380 45 "1" center size=7.2
poly 370 20.6 390 20.6 390 38.6 370 38.6 thin fill=white
text 380 27 "0" center size=7.2
text 380 7 "F" center bold size=7.4
text 404 83 "0" center bold size=7.6
poly 394 56.6 414 56.6 414 74.6 394 74.6 thin fill=white
text 404 63 "2" center size=7.2
poly 394 38.6 414 38.6 414 56.6 394 56.6 thin fill=white
text 404 45 "1" center size=7.2
poly 394 20.6 414 20.6 414 38.6 394 38.6 thin fill=white
text 404 27 "0" center size=7.2
text 428 83 "1" center bold size=7.6
poly 418 56.6 438 56.6 438 74.6 418 74.6 thin fill=white
text 428 63 "2" center size=7.2
poly 418 38.6 438 38.6 438 56.6 418 56.6 thin fill=white
text 428 45 "1" center size=7.2
poly 418 20.6 438 20.6 438 38.6 418 38.6 thin fill=white
text 428 27 "0" center size=7.2
:::

## 4.10.3 LRU page replacement

Replace the page that **has not been used for the longest period of time** in the past. It is an approximation of the optimal algorithm that uses the recent past to predict the near future.

:::fig LRU page replacement: 10 page faults
type: draw
size: 460 95
text 76 83 "page" right bold size=7
text 76 43 "frames" right bold size=7
text 76 7 "fault" right bold size=7
text 92 83 "5" center bold size=7.6
poly 82 56.6 102 56.6 102 74.6 82 74.6 thin fill=pink
text 92 63 "5" center size=7.2
poly 82 38.6 102 38.6 102 56.6 82 56.6 thin fill=white
poly 82 20.6 102 20.6 102 38.6 82 38.6 thin fill=white
text 92 7 "F" center bold size=7.4
text 116 83 "2" center bold size=7.6
poly 106 56.6 126 56.6 126 74.6 106 74.6 thin fill=white
text 116 63 "5" center size=7.2
poly 106 38.6 126 38.6 126 56.6 106 56.6 thin fill=pink
text 116 45 "2" center size=7.2
poly 106 20.6 126 20.6 126 38.6 106 38.6 thin fill=white
text 116 7 "F" center bold size=7.4
text 140 83 "3" center bold size=7.6
poly 130 56.6 150 56.6 150 74.6 130 74.6 thin fill=white
text 140 63 "5" center size=7.2
poly 130 38.6 150 38.6 150 56.6 130 56.6 thin fill=white
text 140 45 "2" center size=7.2
poly 130 20.6 150 20.6 150 38.6 130 38.6 thin fill=pink
text 140 27 "3" center size=7.2
text 140 7 "F" center bold size=7.4
text 164 83 "5" center bold size=7.6
poly 154 56.6 174 56.6 174 74.6 154 74.6 thin fill=white
text 164 63 "5" center size=7.2
poly 154 38.6 174 38.6 174 56.6 154 56.6 thin fill=white
text 164 45 "2" center size=7.2
poly 154 20.6 174 20.6 174 38.6 154 38.6 thin fill=white
text 164 27 "3" center size=7.2
text 188 83 "1" center bold size=7.6
poly 178 56.6 198 56.6 198 74.6 178 74.6 thin fill=white
text 188 63 "5" center size=7.2
poly 178 38.6 198 38.6 198 56.6 178 56.6 thin fill=pink
text 188 45 "1" center size=7.2
poly 178 20.6 198 20.6 198 38.6 178 38.6 thin fill=white
text 188 27 "3" center size=7.2
text 188 7 "F" center bold size=7.4
text 212 83 "0" center bold size=7.6
poly 202 56.6 222 56.6 222 74.6 202 74.6 thin fill=white
text 212 63 "5" center size=7.2
poly 202 38.6 222 38.6 222 56.6 202 56.6 thin fill=white
text 212 45 "1" center size=7.2
poly 202 20.6 222 20.6 222 38.6 202 38.6 thin fill=pink
text 212 27 "0" center size=7.2
text 212 7 "F" center bold size=7.4
text 236 83 "5" center bold size=7.6
poly 226 56.6 246 56.6 246 74.6 226 74.6 thin fill=white
text 236 63 "5" center size=7.2
poly 226 38.6 246 38.6 246 56.6 226 56.6 thin fill=white
text 236 45 "1" center size=7.2
poly 226 20.6 246 20.6 246 38.6 226 38.6 thin fill=white
text 236 27 "0" center size=7.2
text 260 83 "0" center bold size=7.6
poly 250 56.6 270 56.6 270 74.6 250 74.6 thin fill=white
text 260 63 "5" center size=7.2
poly 250 38.6 270 38.6 270 56.6 250 56.6 thin fill=white
text 260 45 "1" center size=7.2
poly 250 20.6 270 20.6 270 38.6 250 38.6 thin fill=white
text 260 27 "0" center size=7.2
text 284 83 "2" center bold size=7.6
poly 274 56.6 294 56.6 294 74.6 274 74.6 thin fill=white
text 284 63 "5" center size=7.2
poly 274 38.6 294 38.6 294 56.6 274 56.6 thin fill=pink
text 284 45 "2" center size=7.2
poly 274 20.6 294 20.6 294 38.6 274 38.6 thin fill=white
text 284 27 "0" center size=7.2
text 284 7 "F" center bold size=7.4
text 308 83 "1" center bold size=7.6
poly 298 56.6 318 56.6 318 74.6 298 74.6 thin fill=pink
text 308 63 "1" center size=7.2
poly 298 38.6 318 38.6 318 56.6 298 56.6 thin fill=white
text 308 45 "2" center size=7.2
poly 298 20.6 318 20.6 318 38.6 298 38.6 thin fill=white
text 308 27 "0" center size=7.2
text 308 7 "F" center bold size=7.4
text 332 83 "0" center bold size=7.6
poly 322 56.6 342 56.6 342 74.6 322 74.6 thin fill=white
text 332 63 "1" center size=7.2
poly 322 38.6 342 38.6 342 56.6 322 56.6 thin fill=white
text 332 45 "2" center size=7.2
poly 322 20.6 342 20.6 342 38.6 322 38.6 thin fill=white
text 332 27 "0" center size=7.2
text 356 83 "5" center bold size=7.6
poly 346 56.6 366 56.6 366 74.6 346 74.6 thin fill=white
text 356 63 "1" center size=7.2
poly 346 38.6 366 38.6 366 56.6 346 56.6 thin fill=pink
text 356 45 "5" center size=7.2
poly 346 20.6 366 20.6 366 38.6 346 38.6 thin fill=white
text 356 27 "0" center size=7.2
text 356 7 "F" center bold size=7.4
text 380 83 "2" center bold size=7.6
poly 370 56.6 390 56.6 390 74.6 370 74.6 thin fill=pink
text 380 63 "2" center size=7.2
poly 370 38.6 390 38.6 390 56.6 370 56.6 thin fill=white
text 380 45 "5" center size=7.2
poly 370 20.6 390 20.6 390 38.6 370 38.6 thin fill=white
text 380 27 "0" center size=7.2
text 380 7 "F" center bold size=7.4
text 404 83 "0" center bold size=7.6
poly 394 56.6 414 56.6 414 74.6 394 74.6 thin fill=white
text 404 63 "2" center size=7.2
poly 394 38.6 414 38.6 414 56.6 394 56.6 thin fill=white
text 404 45 "5" center size=7.2
poly 394 20.6 414 20.6 414 38.6 394 38.6 thin fill=white
text 404 27 "0" center size=7.2
text 428 83 "1" center bold size=7.6
poly 418 56.6 438 56.6 438 74.6 418 74.6 thin fill=white
text 428 63 "2" center size=7.2
poly 418 38.6 438 38.6 438 56.6 418 56.6 thin fill=pink
text 428 45 "1" center size=7.2
poly 418 20.6 438 20.6 438 38.6 418 38.6 thin fill=white
text 428 27 "0" center size=7.2
text 428 7 "F" center bold size=7.4
:::

**Implementation with hardware support:**

- **Counters:** each page-table entry has a time-of-use field. The clock register is copied into it at every reference. The page with the smallest time value is replaced. A search is needed.
- **Stack:** keep a stack of page numbers. When a page is referenced, it is moved to the top. The **LRU page is always at the bottom**. It is best implemented as a doubly linked list. No search is needed.

LRU and OPT are **stack algorithms**: the set of pages in memory for n frames is always a subset of the set for n + 1 frames. So they **never show Belady's anomaly**.

:::note Example 14 (comparison)
How many page faults occur for the string above with 3 frames?
FIFO: **12**, LRU: **10**, OPT: **7**. The first three faults, on the empty frames, are the same for all algorithms.
:::

## 4.10.4 LRU-approximation algorithms

Few computers have enough hardware for true LRU. Many have a **reference bit** for each page. It is set by the hardware when the page is referenced.

- **Additional-reference-bits algorithm.** An 8-bit byte is kept for each page. At regular intervals (every 100 ms) the reference bit is shifted into the high-order bit of the byte, and the other bits are shifted right. The page with the **lowest number** is the LRU page. For example, a page with 11000100 was used more recently than one with 01110111.
- **Second-chance (clock) algorithm.** It is a FIFO algorithm that inspects the reference bit. If the bit is 0, the page is replaced. If it is **1, the page gets a second chance**: the bit is cleared, and the pointer moves on to the next page. The pages form a **circular queue**.
- **Enhanced second-chance algorithm.** It uses the pair (reference bit, modify bit). The first page of the lowest nonempty class is replaced:
   - (0, 0): not recently used, not modified: the best page to replace;
   - (0, 1): not recently used but modified: must be written out;
   - (1, 0): recently used but clean: probably used again soon;
   - (1, 1): recently used and modified: the worst choice.

:::fig Second-chance (clock) page replacement: reference bits in a circular queue
type: draw
size: 460 141.6
poly 97 119.6 123 119.6 123 135.6 97 135.6 thin fill=blue
text 110 124.9 "1" center bold size=7.4
poly 130.9 105.5 156.9 105.5 156.9 121.5 130.9 121.5 thin fill=blue
text 143.9 110.8 "1" center bold size=7.4
poly 145 71.6 171 71.6 171 87.6 145 87.6 thin fill=blue
text 158 76.9 "0" center bold size=7.4
poly 130.9 37.7 156.9 37.7 156.9 53.7 130.9 53.7 thin fill=blue
text 143.9 43 "1" center bold size=7.4
poly 97 23.6 123 23.6 123 39.6 97 39.6 thin fill=blue
text 110 28.9 "0" center bold size=7.4
poly 63.1 37.7 89.1 37.7 89.1 53.7 63.1 53.7 thin fill=blue
text 76.1 43 "1" center bold size=7.4
poly 49 71.6 75 71.6 75 87.6 49 87.6 thin fill=blue
text 62 76.9 "0" center bold size=7.4
poly 63.1 105.5 89.1 105.5 89.1 121.5 63.1 121.5 thin fill=blue
text 76.1 110.8 "1" center bold size=7.4
arrow 110 79.6 110 113.6 red
text 110 7 "(a) before" center bold size=7.2
poly 327 119.6 353 119.6 353 135.6 327 135.6 thin fill=blue
text 340 124.9 "0" center bold size=7.4
poly 360.9 105.5 386.9 105.5 386.9 121.5 360.9 121.5 thin fill=blue
text 373.9 110.8 "0" center bold size=7.4
poly 375 71.6 401 71.6 401 87.6 375 87.6 thin fill=pink
text 388 76.9 "0" center bold size=7.4
poly 360.9 37.7 386.9 37.7 386.9 53.7 360.9 53.7 thin fill=blue
text 373.9 43 "1" center bold size=7.4
poly 327 23.6 353 23.6 353 39.6 327 39.6 thin fill=blue
text 340 28.9 "0" center bold size=7.4
poly 293.1 37.7 319.1 37.7 319.1 53.7 293.1 53.7 thin fill=blue
text 306.1 43 "1" center bold size=7.4
poly 279 71.6 305 71.6 305 87.6 279 87.6 thin fill=blue
text 292 76.9 "0" center bold size=7.4
poly 293.1 105.5 319.1 105.5 319.1 121.5 293.1 121.5 thin fill=blue
text 306.1 110.8 "1" center bold size=7.4
arrow 340 79.6 368 79.6 red
text 340 7 "(b) after" center bold size=7.2
text 226 85.8 "bits 1, 1 are" center size=6.8
text 226 77.2 "cleared; the page" center size=6.8
text 226 68.6 "with 0 is replaced" center size=6.8
:::

## 4.10.5 Counting-based replacement and page buffering

- **Least frequently used (LFU):** the page with the **smallest count** is replaced. An actively used page has a large count. A problem arises if a page is used heavily at first and then never again.
- **Most frequently used (MFU):** the page with the **largest count** is replaced, because the page with the smallest count was probably just brought in.

**Page-buffering algorithms.** The system keeps a pool of free frames. The desired page is read into a free frame **before the victim is written out**, so the process can restart sooner. Modified pages may be written to the disk whenever the paging device is idle.

| Algorithm | Replaces | Remark |
|---|---|---|
| **FIFO** | The oldest page | Simple; Belady's anomaly |
| **OPT** | The page used farthest in the future | Lowest fault rate; cannot be implemented |
| **LRU** | The page not used for the longest time | Good; needs hardware |
| **Second chance** | The oldest page with the reference bit 0 | Cheap approximation of LRU |
| **LFU, MFU** | The page with the smallest or largest count | Rarely used, expensive |

## 4.10.6 C program: FIFO and LRU

```
#include <stdio.h>
int faults(int r[], int n, int f, int lru)
{
    int page[10], time[10], i, j, k, count = 0;
    for (j = 0; j < f; j++) { page[j] = -1; time[j] = -1; }
    for (i = 0; i < n; i++) {
        for (j = 0; j < f && page[j] != r[i]; j++)
            ;
        if (j < f) {                         /* hit */
            if (lru) time[j] = i;            /* time of the last use */
            continue;
        }
        for (k = 0, j = 1; j < f; j++)       /* smallest time = victim */
            if (time[j] < time[k]) k = j;
        page[k] = r[i];
        time[k] = i;                         /* time of loading */
        count++;
    }
    return count;
}
int main(void)
{
    int r[50], n, f, i;
    printf("Number of references and frames: ");
    scanf("%d %d", &n, &f);
    printf("Reference string: ");
    for (i = 0; i < n; i++) scanf("%d", &r[i]);
    printf("FIFO faults = %d\n", faults(r, n, f, 0));
    printf("LRU faults = %d\n", faults(r, n, f, 1));
    return 0;
}
```

For the string above and 3 frames it prints 12 and 10.

# 4.11 Allocation of Frames

How do we divide the free frames among the processes?

**Minimum number of frames.** Each process needs at least the number of frames that a single instruction can reference. It is defined by the **computer architecture**. The maximum is defined by the available physical memory.

**Allocation algorithms**

- **Equal allocation:** m frames among n processes: each gets **m/n frames**.
- **Proportional allocation:** according to the size of each process. If s_{i} is the size of process P_{i} and S = Σ s_{i}, then **a_{i} = (s_{i}/S) × m**.

:::note Example 15 (equal and proportional allocation)
96 frames are divided between two processes of 20 and 140 pages. Find the shares.
Equal: 48 frames each. The first process needs only 20, so 28 frames are wasted.
Proportional: S = 160. a_{1} = 20/160 × 96 = **12**, a_{2} = 140/160 × 96 = **84**.
:::

**Global and local allocation**

| Global replacement | Local replacement |
|---|---|
| A process can select a frame from the set of **all frames**, even one of another process | A process selects only from **its own frames** |
| The number of frames of a process can change | The number of frames does not change |
| A process cannot control its own page-fault rate | The paging behaviour depends only on the process itself |
| Greater system throughput; more common | Less used pages of others are not available to it |

**Nonuniform memory access (NUMA).** In systems with several CPU boards, a CPU can access some parts of memory faster than others. The frames should be allocated "as close as possible" to the CPU on which the process runs.

# 4.12 Thrashing

If a process does not have enough frames for the pages it is using actively, it quickly faults again and again. This high paging activity is called **thrashing**. A process is thrashing if it is **spending more time paging than executing**.

**Cause.** The OS monitors the CPU utilization. If it is too low, the degree of multiprogramming is increased. With global replacement, a process that needs more frames takes them from other processes. These also fault, and they queue up for the paging device. The ready queue empties, and the CPU utilization decreases. The CPU scheduler sees this and **brings in more processes**, which makes it worse. The throughput falls sharply.

:::fig Thrashing
type: draw
size: 460 129.6
arrow 90 21.6 400 21.6 navy
arrow 90 21.6 90 123.6 navy
text 245 7 "degree of multiprogramming" center size=7.2
text 48 75 "CPU" center size=7.2
text 48 65 "utilization" center size=7.2
pline 90.0 21.6 93.0 25.4 96.0 29.1 99.0 32.6 102.0 35.9 105.0 39.1 108.0 42.1 111.0 45 114.0 47.8 117.0 50.5 120.0 53 123.0 55.4 126.0 57.8 129.0 60 132.0 62.1 135.0 64.1 138.0 66 141.0 67.9 144.0 69.7 147.0 71.3 150.0 73 153.0 74.5 156.0 76 159.0 77.4 162.0 78.7 165.0 80 168.0 81.2 171.0 82.4 174.0 83.5 177.0 84.6 180.0 85.6 183.0 86.6 186.0 87.5 189.0 88.4 192.0 89.3 195.0 90.1 198.0 90.9 201.0 91.6 204.0 92.3 207.0 93 210.0 93.6 213.0 94.3 216.0 94.9 219.0 95.4 222.0 96 225.0 96.5 228.0 97 231.0 97.4 234.0 97.9 237.0 98.3 240.0 98.7 243.0 99.1 246.0 99.5 249.0 99.9 252.0 100.2 255.0 100.5 258.0 100.9 261.0 101.2 264.0 101.4 267.0 101.7 270.0 102 273.0 102.2 276.0 102.5 280.0 101.6 282.0 98.7 284.0 94.1 286.0 88.1 288.0 81.1 290.0 73.5 292.0 65.8 294.0 58.4 296.0 51.4 298.0 45.2 300.0 39.8 302.0 35.3 304.0 31.7 306.0 28.8 308.0 26.6 310.0 25 312.0 23.9 314.0 23.1 316.0 22.5 318.0 22.2 320.0 21.9 red thick
line 278 21.6 278 119.6 cons
text 340 97 "thrashing" center bold size=7.6
:::

To stop thrashing we must **decrease the degree of multiprogramming**. A **local replacement algorithm** limits its effects, because one process cannot steal frames from another. To prevent it, we must give a process as many frames as it needs.

**Locality model.** A process moves from locality to locality as it executes. A **locality** is a set of pages that are actively used together, for example the pages of a function, its local variables and some global variables. If fewer frames than the size of the current locality are allocated, the process will thrash.

**Working-set model.** It is based on locality. The parameter **Δ** defines the **working-set window**. The set of pages in the most recent Δ page references is the **working set**. Let WSS_{i} be the working-set size of process P_{i}. The total demand for frames is **D = Σ WSS_{i}**. If **D > m** (the number of available frames), **thrashing** will occur, and the OS suspends one of the processes.

If Δ is too small, it does not cover the entire locality. If it is too large, it may overlap several localities.

:::note Example 16 (working set)
Δ = 8. The page references are 1 2 1 5 7 5 1 2 (time t1) 3 4 4 3 4 3 3 4 (time t2). Find the working sets at t1 and t2. Two other processes have WSS = 6 and 9, and there are 18 frames. Does the system thrash at t1?
WS(t1) = {1, 2, 5, 7}, size 4. WS(t2) = {3, 4}, size 2.
At t1: D = 4 + 6 + 9 = 19 > 18, so **thrashing** will occur. At t2: D = 17 ≤ 18: no thrashing.
:::

**Page-fault frequency (PFF)** is a more direct way. We set an **upper and a lower limit** on the desired page-fault rate. If the actual rate is above the upper limit, the process gets another frame. If it falls below the lower limit, a frame is taken away. If the rate increases and no frames are free, a process must be suspended.

:::fig Page-fault frequency
type: draw
size: 460 129.6
arrow 90 21.6 420 21.6 navy
arrow 90 21.6 90 123.6 navy
text 255 7 "number of frames" center size=7.2
text 48 75 "page-fault" center size=7.2
text 48 65 "rate" center size=7.2
pline 100.0 119.6 104.0 114.3 108.0 109.4 112.0 104.7 116.0 100.3 120.0 96.2 124.0 92.2 128.0 88.5 132.0 85.1 136.0 81.8 140.0 78.7 144.0 75.8 148.0 73 152.0 70.4 156.0 68 160.0 65.7 164.0 63.5 168.0 61.4 172.0 59.5 176.0 57.7 180.0 56 184.0 54.3 188.0 52.8 192.0 51.4 196.0 50 200.0 48.7 204.0 47.5 208.0 46.4 212.0 45.3 216.0 44.3 220.0 43.4 224.0 42.5 228.0 41.6 232.0 40.8 236.0 40.1 240.0 39.3 244.0 38.7 248.0 38 252.0 37.4 256.0 36.9 260.0 36.3 264.0 35.8 268.0 35.4 272.0 34.9 276.0 34.5 280.0 34.1 284.0 33.7 288.0 33.4 292.0 33.1 296.0 32.8 300.0 32.5 304.0 32.2 308.0 31.9 312.0 31.7 316.0 31.4 320.0 31.2 324.0 31 328.0 30.8 332.0 30.6 336.0 30.5 340.0 30.3 344.0 30.1 348.0 30 352.0 29.9 356.0 29.7 360.0 29.6 364.0 29.5 368.0 29.4 372.0 29.3 376.0 29.2 380.0 29.1 384.0 29 388.0 28.9 392.0 28.9 396.0 28.8 400.0 28.7 red thick
line 90 81.6 420 81.6 dash
line 90 45.6 420 45.6 dash
text 300 86 "upper bound" left size=7
text 300 50 "lower bound" left size=7
text 210 101 "increase the number of frames" center size=7
text 152 29 "decrease the number of frames" center size=7
:::

# 4.13 Practice (with answers)

:::panel
1. **Which fragmentation occurs in paging, and which in segmentation?** Internal in paging; external in segmentation.
2. **Page size 512 bytes, logical address 1300. Find the page number and the offset.** 1300 = 2 × 512 + 276: page 2, offset 276.
3. **The page of question 2 is in frame 6. Find the physical address.** 6 × 512 + 276 = 3348.
4. **TLB search 10 ns, memory access 100 ns, hit ratio 90%. Find the EAT.** 0.9 × 110 + 0.1 × 210 = 99 + 21 = 120 ns.
5. **How many entries has the page table for a 32-bit address and pages of 8 KB?** 2^{32}/2^{13} = 2^{19} = 524288.
6. **The holes are 100, 500, 200 KB. Where does best fit place 180 KB?** In the hole of 200 KB; 20 KB are left.
7. **Which algorithms never show Belady's anomaly?** LRU and OPT (stack algorithms).
8. **When is a victim page not written to the disk?** If its modify bit is 0.
9. **Which part of the page-fault time is the largest?** Reading the page from the disk.
10. **What is the first action against thrashing?** Reduce the degree of multiprogramming.
:::

# Quick Revision

:::panel
- Base and limit registers protect memory. The MMU maps logical to physical addresses.
- Binding: compile time, load time, execution time.
- First, best, worst fit. External fragmentation: compaction. Internal: inside a block.
- Paging: page number + offset; frame × page size + offset.
- TLB: EAT = h (t + m) + (1 − h)(t + 2m).
- Page tables: hierarchical, hashed, inverted. Segmentation: base and limit for each segment.
- Demand paging: EAT = (1 − p) ma + p × page-fault time. Copy-on-write shares pages until a write.
- Replacement: FIFO (Belady), OPT (best), LRU, second chance, LFU, MFU.
- Allocation: equal, proportional; global, local.
- Thrashing: more paging than executing. Cure: working set, page-fault frequency.
:::

# 4.14 Important Exam Questions

:::panel
1. Explain address binding and distinguish between logical and physical addresses.
2. Explain swapping with a diagram.
3. Explain first fit, best fit and worst fit with an example. What are external and internal fragmentation?
4. Explain paging with the paging hardware. Translate given logical addresses.
5. What is a TLB? Explain paging with a TLB and find the effective access time.
6. Explain the structures of the page table: hierarchical, hashed and inverted.
7. Explain segmentation with its hardware. Compare it with paging.
8. What is demand paging? Explain the steps in handling a page fault.
9. Explain copy-on-write.
10. For a given reference string find the number of page faults with FIFO, LRU and optimal replacement.
11. What is Belady's anomaly? Give an example.
12. Explain the second-chance algorithm and the allocation of frames.
13. What is thrashing? Explain its cause and how it can be controlled.
:::
