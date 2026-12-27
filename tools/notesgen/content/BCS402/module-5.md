---
code: BCS402
subject: Microcontrollers
scheme: VTU 2022 Scheme
module: 5
title: Caches
syllabus: CACHES: The Memory Hierarchy and Cache Memory, Caches and Memory Management Units. CACHE Architecture: Basic Architecture of a Cache Memory, Basic Operation of a Cache Controller, The Relationship between Cache and Main Memory, Set Associativity, Write Buffers, Measuring Cache Efficiency. CACHE POLICY: Write Policy - Writeback or Writethrough, Cache Line Replacement Policies, Allocation Policy on a Cache Miss. Coprocessor 15 and caches. (Text: Sloss, Symes and Wright, ARM System Developer's Guide: Chapter 12.1 to 12.4)
---

# 5.1 Introduction to Caches

A **cache** is a **small, fast array of memory placed between the processor core and main memory** that stores portions of recently referenced main memory. The processor uses cache memory instead of main memory whenever possible, to increase system performance. The word comes from the French *cacher*, to hide: the cache is hidden from the program, which runs correctly with or without it.

A **write buffer** is often used with a cache: a very small **first-in-first-out (FIFO)** memory between the core and main memory. It frees the core and cache from the slow writes to main memory.

**Why a cache works: locality of reference.** Programs tend to run small loops of code that repeatedly work on local sections of data memory.

- **Temporal locality:** a location used now is likely to be used **again soon** (instructions of a loop, a counter).
- **Spatial locality:** locations **near** the one used now are likely to be used soon (the next instruction, the next array element).

Data is loaded into the cache once, and then used many times. To profit from spatial locality, a whole **block** (cache line) is loaded at a time.

**Drawback:** it is hard to determine the **execution time** of a program, because the time depends on what is in the cache at that moment.

# 5.2 The Memory Hierarchy and Cache Memory

:::fig Memory hierarchy
type: draw
size: 460 168
poly 200 148 260 148 260 162 200 162 fill=pink thin
text 230 152 "Registers" center bold size=6.6
poly 176 122 284 122 284 142 176 142 fill=cream thin
text 230 129 "TCM and level 1 cache (SRAM)" center bold size=6.4
poly 152 96 308 96 308 116 152 116 fill=green thin
text 230 103 "Level 2 cache (SRAM)" center bold size=6.6
poly 124 70 336 70 336 90 124 90 fill=blue thin
text 230 77 "Main memory: DRAM, flash, SRAM" center bold size=6.6
poly 90 44 370 44 370 64 90 64 fill=lav thin
text 230 51 "Secondary storage: disk, tape, network" center bold size=6.6
arrow 66 44 66 162 navy
text 60 104 "faster" right size=6.6
text 60 94 "smaller" right size=6.6
text 60 84 "costlier" right size=6.6
arrow 394 162 394 44 navy
text 400 104 "slower" size=6.6
text 400 94 "larger" size=6.6
text 400 84 "cheaper" size=6.6
text 230 24 "Processor core: registers, TCM, L1     Board: main memory     Device: secondary storage" center size=6.4 italic
:::

- **Registers** are at the innermost level, tightly coupled to the core. They give the fastest access in the system.
- At the **primary level**, memory components are connected to the core through dedicated on-chip interfaces: **tightly coupled memory (TCM)** and **level 1 (L1) cache**.
- **Main memory** (SRAM, DRAM, flash) is also at the primary level. It stores programs while they run.
- **Secondary storage** (disk drives and removable memory) is large, slow and relatively cheap. It stores very large programs or data not currently being used. Secondary memory varies from hundreds of kilobytes to gigabytes; access times are typically in tens of milliseconds.
- An **L2 cache** between L1 and main memory is called a *secondary cache*. L1 is a small, high-speed on-chip memory; L2 is larger and slower.

:::fig Relationship between the core, cache, write buffer and main memory
type: draw
size: 460 132
text 105 122 "Without a cache" center bold
text 335 122 "With a cache" center bold
poly 20 60 80 60 80 90 20 90 fill=blue thin
text 50 72 "Core" center bold
poly 130 50 190 50 190 100 130 100 fill=grey thin
text 160 78 "Main" center bold
text 160 67 "memory" center bold
arrow 80 80 130 80 navy
arrow 130 70 80 70 navy
text 105 54 "word, byte" center size=6.2
text 105 34 "every access is slow" center size=6.4 italic
poly 230 60 280 60 280 90 230 90 fill=blue thin
text 255 72 "Core" center bold
poly 310 72 365 72 365 104 310 104 fill=cream thin
text 337 85 "Cache" center bold
poly 310 34 365 34 365 58 310 58 fill=pink thin
text 337 46 "Write" center bold size=6.4
text 337 38 "buffer" center bold size=6.4
poly 400 40 455 40 455 104 400 104 fill=grey thin
text 427 78 "Main" center bold
text 427 67 "memory" center bold
arrow 280 84 310 88 navy
arrow 310 82 280 78 navy
arrow 337 72 337 58 thin
arrow 400 90 365 90 navy
arrow 365 46 400 46 navy
text 295 98 "word, byte" center size=6
text 383 97 "block" center size=6
text 383 36 "slow" center size=6
text 345 14 "core to cache: fast; cache to memory: slow, in blocks" center size=6.4 italic
:::

The upper half of the system works at the speed of the core. The cache transfers data between itself and main memory in small **blocks** of 4 to 16 or more words, called **cache lines**.

## 5.2.1 Caches and memory management units

If a cached core supports **virtual memory**, the cache can be placed between the core and the MMU, or between the MMU and physical memory. This decides which **addressing realm** the cache operates in, and how a programmer must view the memory system.

:::fig Logical and physical caches
type: draw
size: 460 124
text 10 108 "Logical (virtual) cache" bold
poly 10 74 70 74 70 98 10 98 fill=blue thin
text 40 83 "Core" center
poly 130 74 200 74 200 98 130 98 fill=cream thin
text 165 83 "Cache" center bold
poly 260 74 320 74 320 98 260 98 fill=lav thin
text 290 83 "MMU" center
poly 390 74 450 74 450 98 390 98 fill=grey thin
text 420 83 "Memory" center
arrow 70 86 130 86 navy
arrow 200 86 260 86 navy
arrow 320 86 390 86 navy
text 100 90 "virtual" center size=6.2
text 230 90 "virtual" center size=6.2
text 355 90 "physical" center size=6.2
text 10 48 "Physical cache" bold
poly 10 14 70 14 70 38 10 38 fill=blue thin
text 40 23 "Core" center
poly 130 14 200 14 200 38 130 38 fill=lav thin
text 165 23 "MMU" center
poly 260 14 320 14 320 38 260 38 fill=cream thin
text 290 23 "Cache" center bold
poly 390 14 450 14 450 38 390 38 fill=grey thin
text 420 23 "Memory" center
arrow 70 26 130 26 navy
arrow 200 26 260 26 navy
arrow 320 26 390 26 navy
text 100 30 "virtual" center size=6.2
text 230 30 "physical" center size=6.2
text 355 30 "physical" center size=6.2
:::

| Point | Logical (virtual) cache | Physical cache |
|---|---|---|
| Position | Between the core and the MMU | Between the MMU and main memory |
| Stores data by | Virtual address | Physical address |
| Speed on a hit | Faster: the core accesses data without going through the MMU | Slower: the MMU must first translate the address |
| ARM cores | ARM7 to ARM10, including StrongARM and XScale | ARM11 family |

**The improvement a cache provides** is possible because computer programs execute in non-random ways: predictable program execution is the key to the success of cached systems. The same code in a loop, and the same data, are fetched again and again.

# 5.3 Cache Architecture

ARM uses two bus architectures in its cached cores: **Von Neumann** and **Harvard**. They differ in the separation of the instruction and data paths between the core and memory.

- **Von Neumann:** a **single (unified) cache** is used for instructions and data.
- **Harvard:** separate instruction and data buses improve overall performance, but need **two caches**: an **instruction cache (I-cache)** and a **data cache (D-cache)**. This is called a **split cache**.

## 5.3.1 Basic architecture of a cache memory

A simple cache has two main parts: a **cache controller** and a **cache memory**. The cache memory is a dedicated memory array accessed in units called **cache lines**. The controller uses different portions of the address issued by the processor during a memory request to select parts of cache memory.

The cache memory has three main parts:

- **Directory store:** holds the **cache-tag** for each line, which tells **where in main memory** the line came from.
- **Data section:** holds the **data** read from main memory.
- **Status information:** status bits. The two common ones are the **valid bit** and the **dirty bit**.
  - **Valid bit:** marks a cache line as active: it contains live data taken from main memory and available to the core.
  - **Dirty bit:** marks that the line contains data **different** from the value stored in main memory.

The **size of a cache** is the actual code or data the cache can store: the cache memory used for tags and status bits is **not** counted.

:::fig A 4 KB cache with 256 lines of four 32-bit words (direct mapped)
type: draw
size: 460 190
text 8 178 "Address issued by the core" bold
poly 8 150 150 150 150 170 8 170 fill=lav thin
text 79 157 "Tag [31:12]" center bold
poly 150 150 230 150 230 170 150 170 fill=blue thin
text 190 157 "Set index [11:4]" center bold size=6.4
poly 230 150 300 150 300 170 230 170 fill=green thin
text 265 157 "Data index [3:0]" center bold size=6
text 104 130 "Directory store" center size=6.4
text 180 130 "Status" center size=6.4
text 320 130 "Data section" center size=6.4
poly 56 104 152 104 152 122 56 122 fill=lav thin
text 104 110 "cache-tag" center
poly 152 104 180 104 180 122 152 122 fill=grey thin
text 166 110 "v" center
poly 180 104 208 104 208 122 180 122 fill=grey thin
text 194 110 "d" center
poly 208 104 264 104 264 122 208 122 fill=cream thin
text 236 110 "word3" center
poly 264 104 320 104 320 122 264 122 fill=cream thin
text 292 110 "word2" center
poly 320 104 376 104 376 122 320 122 fill=cream thin
text 348 110 "word1" center
poly 376 104 432 104 432 122 376 122 fill=cream thin
text 404 110 "word0" center
poly 56 84 432 84 432 102 56 102 thin
text 244 90 "line 1" center size=6.4
poly 56 64 432 64 432 82 56 82 thin
text 244 70 ". . ." center
poly 56 44 432 44 432 62 56 62 thin
text 244 50 "line 255" center size=6.4
pline 190 150 190 142 34 142 34 53 thin
arrow 34 113 56 113 thin
arrow 34 93 56 93 thin
arrow 34 53 56 53 thin
text 30 98 "select" right size=6
text 30 90 "a line" right size=6
arrow 104 44 104 28 navy
text 104 18 "compare with the address tag" center size=6.4
arrow 348 44 348 28 navy
text 348 18 "word or byte to the core" center size=6.4
text 230 4 "hit = tags equal and valid bit set" center bold size=6.6
:::

## 5.3.2 Basic operation of a cache controller

The **cache controller** is hardware that copies code or data from main memory to cache memory **automatically**. It performs this task without the knowledge of the software. It intercepts read and write memory requests before passing them on to the memory controller. It divides the address of the request into three fields:

| Field | Purpose |
|---|---|
| **Set index** | Locates the set (line) in the cache that may hold the requested data |
| **Tag** | Compared with the cache-tag of that line, to see whether it is the right block |
| **Data index** | Selects the word, halfword or byte within the cache line |

1. The controller uses the **set index** to find the line. The line holds a cache-tag and status bits.
2. It checks the **valid bit**, and **compares the cache-tag with the tag field** of the requested address.
3. If both checks succeed it is a **cache hit**: the controller uses the **data index** to select the data and supplies it to the core.
4. If either fails it is a **cache miss**: the controller copies an entire cache line from main memory to cache memory and provides the requested code or data to the processor. This is known as a **cache line fill**.

Some controllers supply the critical word first or let the processor continue while the line is being filled: this is called **data streaming**.

:::note Example 1 (splitting an address)
A direct-mapped cache is 4 KB with 16-byte lines. Find the fields of the address **0x00004A38**.
Number of lines = 4096/16 = 256. Data index = log_{2} 16 = **4 bits**; set index = log_{2} 256 = **8 bits**; tag = 32 − 8 − 4 = **20 bits**.
0x00004A38 → tag = **0x00004**, set index = **0xA3** (line 163), data index = **0x8** (word 2 of the line).
:::

:::note Example 2 (another cache size)
A 16 KB four-way set associative cache has 32-byte lines. Find the field widths and split 0x12345678.
Lines = 16384/32 = 512; sets = 512/4 = **128**. Data index **5 bits**, set index **7 bits**, tag 32 − 12 = **20 bits**.
0x12345678 → tag = **0x12345**, set = **0x33** (51), data index = **0x18**.
:::

## 5.3.3 The relationship between cache and main memory: direct mapping

In a **direct-mapped** cache, each addressed location in main memory maps to a **single location** in cache memory. Since main memory is much larger than cache memory, **many addresses in main memory map to the same cache location**.

With a 4 KB direct-mapped cache, addresses that are exactly 4 KB (0x1000) apart use the same line: 0x00000A38, 0x00001A38, 0x00002A38 and so on all have set index 0xA3. The **tag** tells them apart.

:::fig How main memory maps to a direct-mapped cache
type: draw
size: 460 146
text 90 136 "Main memory" center bold
poly 50 106 130 106 130 128 50 128 fill=grey thin
poly 50 84 130 84 130 106 50 106 fill=grey thin
poly 50 62 130 62 130 84 50 84 fill=grey thin
poly 50 40 130 40 130 62 50 62 fill=grey thin
poly 50 114 130 114 130 120 50 120 fill=pink thin
poly 50 92 130 92 130 98 50 98 fill=pink thin
poly 50 70 130 70 130 76 50 76 fill=pink thin
poly 50 48 130 48 130 54 50 54 fill=pink thin
text 46 115 "0x3A30" right size=6.2
text 46 93 "0x2A30" right size=6.2
text 46 71 "0x1A30" right size=6.2
text 46 49 "0x0A30" right size=6.2
poly 280 60 370 60 370 106 280 106 fill=cream thin
poly 280 78 370 78 370 86 280 86 fill=pink thin
text 325 114 "4 KB cache" center bold
text 376 79 "set index 0xA3" size=6.4
arrow 130 117 280 84 thin
arrow 130 95 280 83 thin
arrow 130 73 280 81 thin
arrow 130 51 280 80 thin
text 230 22 "Every 4 KB, one block of memory competes for the same cache line." center size=6.6
text 230 10 "Only one of them can be in the cache at a time." center size=6.6
:::

**Drawback: thrashing.** A direct-mapped cache is simple, but it is subject to high levels of **thrashing**: a software battle for the same location in cache memory. The result is the **repeated loading and eviction** of a cache line.

:::note Example 3 (thrashing)
```
do
{
    if (x >= 0)
        routineA();            /* code at 0x00001A30 */
    else
        routineB();            /* code at 0x00002A30 */
    x = data[k];               /* data at 0x00003A30 */
} while (--k);
```
In a 4 KB unified direct-mapped cache the code and the data all have set index 0xA3. Suppose that in each of 100 iterations one line of routineA, one line of data and one line of routineB are used in turn. Each load **evicts** the line needed next:
- direct mapped: **300 misses and 0 hits**;
- four-way set associative cache of the same size: the three lines fit in the same set together, so there are only **3 misses and 297 hits**.
:::

## 5.3.4 Set associativity

To reduce the frequency of thrashing, a design feature divides the cache memory into **smaller equal units called ways**. The set index now addresses **more than one cache line**: it points to **one cache line in each way**. A group of cache lines with the same set index are said to be **set associative**, and form a **set**.

A block from main memory can be stored in **any way** of its set, so sequential blocks and competing blocks do not evict each other so often.

:::fig A 4 KB four-way set associative cache (64 sets, 16-byte lines)
type: draw
size: 460 156
poly 60 128 230 128 230 146 60 146 fill=lav thin
text 145 134 "Tag [31:10]" center bold
poly 230 128 310 128 310 146 230 146 fill=blue thin
text 270 134 "Set index [9:4]" center bold size=6.4
poly 310 128 390 128 390 146 310 146 fill=green thin
text 350 134 "Data index [3:0]" center bold size=6.4
poly 40 44 125 44 125 104 40 104 fill=grey thin
poly 135 44 220 44 220 104 135 104 fill=grey thin
poly 230 44 315 44 315 104 230 104 fill=grey thin
poly 325 44 410 44 410 104 325 104 fill=grey thin
text 82 108 "Way 0" center bold size=6.6
text 177 108 "Way 1" center bold size=6.6
text 262 108 "Way 2" center bold size=6.6
text 367 108 "Way 3" center bold size=6.6
poly 40 70 125 70 125 80 40 80 fill=pink thin
poly 135 70 220 70 220 80 135 80 fill=pink thin
poly 230 70 315 70 315 80 230 80 fill=pink thin
poly 325 70 410 70 410 80 325 80 fill=pink thin
text 82 73 "tag v d data" center size=5.8
text 177 73 "tag v d data" center size=5.8
text 272 73 "tag v d data" center size=5.8
text 367 73 "tag v d data" center size=5.8
pline 270 128 270 120 22 120 22 75 thin
arrow 22 75 40 75 thin
text 420 73 "one set" size=6.4
text 225 26 "The tag is compared with the cache-tags of all four ways at the same time" center size=6.6
text 225 12 "4 KB = 4 ways × 64 sets × 16 bytes" center bold size=6.6
:::

| 4 KB cache, 16-byte lines | Direct mapped | Four-way |
|---|---|---|
| Number of sets | 256 | 64 |
| Set index | 8 bits [11:4] | 6 bits [9:4] |
| Tag | 20 bits | 22 bits |
| Lines where a block can go | 1 | 4 |
| Memory blocks that compete for a set are | 4 KB apart | 1 KB apart |
| Tag comparisons per access | 1 | 4 |

Note that the size of the area of main memory that maps to the cache is now **1 KB instead of 4 KB**, so the likelihood of two blocks mapping to the same set is four times greater. But the likelihood of a needed line being **evicted** is lower, because there are four places for it.

**Increasing set associativity.** As the associativity of a cache controller goes up, the probability of thrashing goes down. The ideal goal is to maximise set associativity by designing a cache so that **any main memory location maps to any cache line**: this is a **fully associative** cache. But the hardware complexity increases: as the number of ways grows, so does the number of comparators.

One method used by designers is **content addressable memory (CAM)**. A CAM uses a set of comparators to compare the input tag address with a cache-tag stored in **each valid cache line** at the same time. It works in the **opposite way to a RAM**: a RAM produces *data* when given an address; a CAM produces an *address* if a given data value exists in memory. ARM920T and ARM940T use CAM; for example, the caches in the ARM940T are **64-way** set associative.

:::note Example 4 (mapping and misses)
A cache has 8 lines. The core uses blocks **0, 8, 0, 6, 8** in this order. Find the misses (LRU replacement).
| Access | Direct mapped (block mod 8) | Two-way, 4 sets (block mod 4) | Fully associative |
|---|---|---|---|
| 0 | miss (line 0) | miss (set 0) | miss |
| 8 | miss (replaces 0) | miss (set 0, other way) | miss |
| 0 | miss (replaces 8) | **hit** | **hit** |
| 6 | miss (line 6) | miss (set 2) | miss |
| 8 | miss (replaces 0) | **hit** | **hit** |
| **Misses** | **5** | **3** | **3** |
Two ways are already enough to stop blocks 0 and 8 from fighting for the same line.
:::

## 5.3.5 Write buffers

A **write buffer** is a very small, fast **FIFO** memory buffer that temporarily holds data that the processor would normally write to main memory. In a system without one, the processor writes directly to main memory. With one, data is written at **high speed to the FIFO** and then emptied to slower main memory.

- It **reduces the processor time** taken to write small blocks of sequential data to main memory. It is at the same level as the L1 cache.
- Its efficiency depends on the **ratio of main memory writes to the number of instructions executed**. If the software does not write too many sequential blocks, the buffer does not fill and the program continues in registers and cache memory. If it fills, the core must wait.
- It also improves **cache performance** during cache line evictions: if the controller evicts a dirty line, it writes the line to the write buffer instead of main memory. The new cache line data is available sooner.
- Data in the write buffer is **not available for reading** until it has left the buffer. The same is true for an evicted line. This is one of the reasons why the FIFO depth is quite small, only a few cache lines.
- Some write buffers are not strictly FIFO: the ARM10 family supports **coalescing**, the merging of write operations into a single cache line. It is also called **write merging**, **write collapsing** or **write combining**.

## 5.3.6 Measuring cache efficiency

Two terms describe the efficiency of a program with a cache: the **cache hit rate** and the **cache miss rate**.

- **Hit rate = (cache hits / memory requests) × 100**
- **Miss rate = 100 − hit rate**

The rates can measure reads, writes or both. Two other terms: **hit time** is the time taken to access a location in the cache; **miss penalty** is the time to load a cache line from main memory.

Average memory access time = hit time + (miss rate × miss penalty)

:::note Example 5 (hit rate and average access time)
A program makes 20 000 memory requests, of which 19 000 are found in the cache. The hit time is 1 cycle and the miss penalty is 10 cycles.
Hit rate = 19000/20000 × 100 = **95%**; miss rate = **5%**.
Average time = 1 + 0.05 × 10 = **1.5 cycles**.
If the hit rate falls to 90%: 1 + 0.10 × 10 = **2.0 cycles**, which is 33% slower for a drop of only 5% in the hit rate.
:::

:::note Example 6 (order of loops)
A 64 × 64 array of int is added on a 1 KB direct-mapped cache with 16-byte lines (4 ints per line), first **row by row** and then **column by column**.
```
for (i = 0; i < 64; i++)           /* row by row: sequential addresses */
    for (j = 0; j < 64; j++)
        sum += a[i][j];
```
Row by row: one miss loads four elements, so 1 miss and 3 hits: hit rate **75%** (1024 misses).
Column by column (loops exchanged): successive elements are 256 bytes apart, and each line is evicted before its next element is used: hit rate **0%** (4096 misses).
C stores arrays by rows, so the **last index should change fastest**.
:::

# 5.4 Cache Policy

Three policies determine the operation of a cache: the **write policy**, the **replacement policy** and the **allocation policy**.

:::fig The three cache policies
type: cards
cols: 3
Write policy | where is data stored on a write?; writethrough: cache and memory; writeback: cache only | blue
Replacement policy | which line of the set is evicted?; round-robin; pseudorandom; LRU | cream
Allocation policy | when is a new line loaded?; read-allocate; read-write-allocate | green
:::

## 5.4.1 Write policy: writeback or writethrough

When the processor core **writes to memory**, the cache controller has two alternatives.

**Writethrough.** The controller writes to **both cache and main memory** when there is a cache hit on write, so that the cache and main memory stay **coherent at all times**. A write to main memory occurs for each write to the cache, so writethrough is **slower** than writeback.

**Writeback.** The controller writes to **valid cache data memory and not to main memory**. So valid cache lines and main memory may contain **different data**: the cache line holds the most recent data and main memory older data. The controller must use the **dirty bit**: when it writes a value to the cache, it sets the dirty bit. If a dirty line is later **evicted**, the controller writes it to main memory, so that no information is lost.

| Point | Writethrough | Writeback |
|---|---|---|
| A write hit updates | Cache and main memory | Cache only |
| Main memory | Always up to date | May hold old data |
| Dirty bit | Not needed | Needed |
| Bus traffic | High: every write goes to memory | Low: only evicted dirty lines |
| Speed | Slower | Faster, especially for repeated writes |
| Eviction | Line can be discarded | A dirty line must be written to memory first |
| Good for | Shared data, simple controllers | Local variables, stacks, loop counters |

A performance advantage of writeback is seen when data is stored **temporarily by a subroutine**: it is often used and then discarded, so it need never be written to main memory. A disadvantage is the time taken on a miss, if a dirty line has to be written out before the new line is loaded.

:::note Example 7 (memory writes)
A loop writes 500 times to the same variable, which is in the cache. How many writes to main memory occur?
**Writethrough:** one for each store = **500** writes.
**Writeback:** none during the loop; when the line is evicted, **1** line is written back.
:::

## 5.4.2 Cache line replacement policies

On a cache miss, the cache controller must select a cache line from the available set in cache memory to store the new information from main memory. The line selected for replacement is called a **victim**. If the victim contains valid, dirty data, the controller must write it to main memory before it copies new data into the line. The process of selecting and replacing a victim is called **eviction**.

The strategy to select the next victim is the **replacement policy**. On a set associative cache, the set index selects the set and the policy selects the **way**. ARM cached cores support two policies:

- **Round-robin or cyclic replacement:** simply selects the **next cache line in a set**. A **victim counter** increments each time the controller allocates a line; when it reaches a maximum value it is reset to a defined base value.
- **Pseudorandom replacement:** selects the next line **at random** from the set. The victim counter is incremented by a **randomly selected value**. When it reaches the maximum it is reset to a defined base value.

| Point | Round-robin | Pseudorandom |
|---|---|---|
| Predictability | **Greater predictability**: desirable in an embedded system | Less predictable |
| Performance | Can change **suddenly** with a small change in memory access | More uniform; avoids the worst patterns |

Another common policy is **least recently used (LRU)**: it keeps track of line use and selects the line that has been **unused for the longest time**. ARM's own cached cores do **not** support LRU, but some chip makers add an LRU cache of their own around an ARM core. Many ARM cores let the software choose between round-robin and pseudorandom.

:::note Example 8 (round-robin and LRU)
One set of a four-way cache is empty. The blocks used are **A, B, C, D, A, E, A**.
| Access | Round-robin | LRU |
|---|---|---|
| A, B, C, D | 4 misses: ways 0, 1, 2, 3 | 4 misses: ways 0, 1, 2, 3 |
| A | hit | hit |
| E | miss: the victim is way 0 (**A**) | miss: the victim is **B** (oldest use) |
| A | **miss**: A was just evicted; the victim is B | **hit** |
| **Total** | **6 misses, 1 hit** | **5 misses, 2 hits** |
:::

## 5.4.3 Allocation policy on a cache miss

There are two strategies that a cache controller may use to **allocate a cache line** after a cache miss:

- **Read-allocate:** allocates a cache line only during a **read from main memory**. If the victim contains valid dirty data, it is written to main memory before the line is filled with new data. A **write** of new data to memory does **not** update the contents of the cache, unless a cache line was allocated on a previous read. If the line contains valid data, the write updates the cache and may update main memory (if writethrough). If the data is not in the cache, the controller writes to main memory only.
- **Read-write-allocate:** allocates a cache line for **either a read or a write**. Any load or store to main memory, which is not in cache memory, allocates a cache line. On a memory **read** the controller uses a read-allocate policy. On a **write** it also allocates a line: if the victim is dirty, it is first written back; the controller then fills the line from main memory, and the core writes the data to the corresponding location in the line. If it is a writethrough cache, the data is also written to main memory.

ARM7, ARM9 and ARM10 cores use a **read-allocate** policy on a miss. The Intel XScale supports both read-allocate and **write-allocate** on a miss.

| Core | Write policy | Replacement policy | Allocation policy |
|---|---|---|---|
| ARM720T | Writethrough | Random | Read-miss |
| ARM740T | Writethrough | Random | Read-miss |
| ARM920T | Writethrough, writeback | Random, round-robin | Read-miss |
| ARM940T | Writethrough, writeback | Random | Read-miss |
| ARM926EJ-S | Writethrough, writeback | Random, round-robin | Read-miss |
| ARM946E-S | Writethrough, writeback | Random, round-robin | Read-miss |
| Intel StrongARM | Writeback | Round-robin | Read-miss |
| Intel XScale | Writethrough, writeback | Round-robin | Read-miss, write-miss |

:::fig What happens on a read and on a write (writeback cache, read-allocate)
type: cards
cols: 4
Read hit | data comes from the cache line; no memory access | green
Read miss | choose a victim; write it back if dirty; load the new line | cream
Write hit | write to the cache line; set the dirty bit | blue
Write miss | write to main memory through the write buffer; no line is allocated | pink
:::

# 5.5 Coprocessor 15 and Caches

Several **coprocessor 15 (CP15)** registers are used to specifically configure and control ARM cached cores. The primary CP15 registers **c7** and **c9** control the setup and operation of the cache. The CP15:c7 registers are **write only** and clean and flush the cache. CP15:c9 defines the victim pointer base address, which determines the number of lines of code or data that are **locked** in the cache.

| Function | Primary register | Secondary registers | Opcode 2 |
|---|---|---|---|
| Clean and flush cache | c7 | c5, c6, c7, c10, c13, c14 | 0, 1, 2 |
| Drain write buffer | c7 | c10 | 4 |
| Cache lockdown | c9 | c0 | 0, 1 |
| Round-robin replacement | c15 | c0 | 0 |

There are other CP15 registers that affect cache operation; their definition is **core dependent**. The table lists the bits of the control register **c1** that matter for the cache (most ARM9 cores):

| Bit of c1 | Function when set to 1 |
|---|---|
| 0 (M) | MMU or protection unit enabled |
| 2 (C) | Data cache (or unified cache) enabled |
| 3 (W) | Write buffer enabled |
| 12 (I) | Instruction cache enabled |
| 14 (RR) | Round-robin replacement instead of random |

:::panel
**Two terms to remember**
- **Flush (invalidate) a cache:** clear the **valid bit** of the lines, so the stored data is discarded. It is needed before enabling a cache, or when main memory has been changed by another device.
- **Clean a cache:** write the **dirty lines** out to main memory and clear their dirty bits, so that main memory becomes coherent with the cache. A clean is needed only with the writeback policy.
:::

:::note Example 9 (CP15 cache operations)
```
        MOV   r0, #0
        MCR   p15, 0, r0, c7, c10, 4   ; drain the write buffer
        MCR   p15, 0, r0, c7, c7, 0    ; flush both the I-cache and D-cache

        MRC   p15, 0, r1, c1, c0, 0    ; read the control register c1
        ORR   r1, r1, #0x1000          ; bit 12: enable the I-cache
        ORR   r1, r1, #0x0004          ; bit 2: enable the D-cache
        ORR   r1, r1, #0x0008          ; bit 3: enable the write buffer
        ORR   r1, r1, #0x4000          ; bit 14: round-robin replacement
        MCR   p15, 0, r1, c1, c0, 0    ; write it back
```
Always **flush the caches before enabling them**, because after reset the status bits may be random. If all the other bits were 0, r1 is now **0x0000500C**. These instructions need a **privileged** mode.
:::

# 5.6 Writing Cache-Friendly Programs

- Access arrays **sequentially**, with the last index changing fastest (Example 6).
- Keep **loops small**, so that all the code stays in the I-cache; do not unroll too much.
- Keep the **data used together close together**, and in the same cache line if possible.
- Avoid arrays whose sizes are large powers of two placed one after another: they map to the same sets and cause thrashing.
- Configure memory-mapped **peripheral registers as non-cacheable**, because they change without the core writing to them.
- Use **TCM or cache lockdown** for interrupt handlers that need predictable timing.

# 5.7 Practice (with answers)

:::panel
1. **Find the number of lines and sets of an 8 KB two-way cache with 32-byte lines.** Lines 8192/32 = **256**; sets 256/2 = **128**.
2. **Give the tag, set index and data index widths of that cache (32-bit address).** Data 5, set 7, tag 32 − 12 = **20 bits**.
3. **For a 4 KB direct-mapped cache with 16-byte lines, do 0x1A38 and 0x7A34 use the same line?** Set index of both is 0xA3: **yes**, with tags 0x1 and 0x7, so they evict each other.
4. **Hit rate 98%, hit time 1 cycle, miss penalty 10 cycles. Average time?** 1 + 0.02 × 10 = **1.2 cycles**.
5. **How many bits of tag and status does a 4 KB direct-mapped cache need (16-byte lines, valid and dirty bits)?** 256 × (20 + 2) = **5632 bits** = 704 bytes, not counted in the 4 KB.
6. **How many ways does a fully associative cache with 64 lines have?** One set of **64 ways**.
7. **Which bit tells the controller to write a line back when it is evicted?** The **dirty bit**.
8. **Which operation must be done before a DMA device reads memory written by the core, with a writeback cache?** **Clean** the D-cache and drain the write buffer.
:::

# Quick Revision

:::panel
- Cache: small, fast memory between core and main memory; works because of temporal and spatial locality.
- Logical cache: between core and MMU, virtual addresses, faster. Physical cache: after the MMU.
- Cache line = cache-tag + valid bit + dirty bit + data. Address = tag, set index, data index.
- Cache size = line size × sets × ways. Hit = valid and tags equal; a miss causes a line fill.
- Direct mapped: one place per block, thrashing. Set associative: one place in each way. CAM compares all tags at once.
- Write buffer: small FIFO that hides slow memory writes.
- Hit rate = hits/requests × 100. Average time = hit time + miss rate × miss penalty.
- Writethrough: cache and memory together. Writeback: cache only, dirty bit, written on eviction.
- Replacement: round-robin (predictable), pseudorandom; LRU. Allocation: read-allocate, read-write-allocate.
- CP15: c7 clean, flush and drain; c9 lockdown; c1 enables the caches and write buffer.
:::

# 5.8 Important Exam Questions

:::panel
1. What is a cache? Explain the memory hierarchy with a neat diagram. Why does a cache improve performance?
2. Differentiate between logical and physical caches with a diagram.
3. Explain the basic architecture of a cache memory with a neat diagram.
4. Explain the basic operation of a cache controller. Split the address 0x00004A38 for a 4 KB cache with 16-byte lines.
5. Explain the relationship between cache and main memory. What is thrashing?
6. What is set associativity? Explain a 4 KB four-way set associative cache. What is a CAM?
7. Explain write buffers. How do they improve performance?
8. Define hit rate, miss rate, hit time and miss penalty. Solve a numerical example.
9. Compare the writethrough and writeback policies.
10. Explain the cache line replacement policies with an example.
11. Explain the allocation policies on a cache miss.
12. How is coprocessor 15 used to control caches? Write the code to flush and enable the caches.
:::
