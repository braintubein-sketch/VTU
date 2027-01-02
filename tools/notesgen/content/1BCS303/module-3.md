---
code: 1BCS303
subject: Digital Design and Computer Organization
scheme: VTU 2025 Scheme
module: 3
title: Basic Structure of Computers and Machine Instructions
syllabus: Basic Structure of Computers: Functional Units, Basic Operational Concepts, Bus structure, Performance - Processor Clock, Basic Performance Equation, Clock Rate, Instruction Set: CISC and RISC, Performance Measurement. Machine Instructions and Programs: Memory Location and Addresses, Memory Operations, Instruction and Instruction sequencing, Addressing Modes. (Text book 2: Carl Hamacher, Zvonko Vranesic, Safwat Zaky, Computer Organization, 5th edition: 1.2, 1.3, 1.4, 1.6, 2.2 to 2.5)
---

# 3.1 Functional Units of a Computer

A computer has **five functionally independent main parts**: input, memory, arithmetic and logic, output and control units.

:::fig Basic functional units of a computer
type: draw
size: 460 133
poly 25 7 155 7 155 127 25 127 thin fill=grey
text 90 14.4 "I/O unit" center bold size=7.4
poly 42 81 138 81 138 113 42 113 thin fill=blue
text 90 94.2 "Input" center bold size=7.8
poly 42 33 138 33 138 65 42 65 thin fill=blue
text 90 46.2 "Output" center bold size=7.8
poly 188 25 272 25 272 121 188 121 thin fill=cream
text 230 70.2 "Memory" center bold size=7.8
poly 310 7 440 7 440 127 310 127 thin fill=grey
text 375 14.4 "Processor" center bold size=7.4
poly 325 81 425 81 425 113 325 113 thin fill=blue
text 375 98.6 "Arithmetic and" center bold size=7.4
text 375 90 "logic (ALU)" center bold size=7.4
poly 325 33 425 33 425 65 325 65 thin fill=blue
text 375 46.2 "Control" center bold size=7.8
poly 138 101 179.2 101 179.2 105 188 97 179.2 89 179.2 93 138 93 thin fill=grey
poly 188 45 146.8 45 146.8 41 138 49 146.8 57 146.8 53 188 53 thin fill=grey
poly 272 97 280.8 105 280.8 101 316.2 101 316.2 105 325 97 316.2 89 316.2 93 280.8 93 280.8 89 thin fill=grey
poly 272 53 316.2 53 316.2 57 325 49 316.2 41 316.2 45 272 45 thin fill=grey
:::

The **input unit** accepts coded information from people or from other computers. The information is either stored in the **memory** for later use or used at once by the **arithmetic and logic circuits**. The steps of the processing are given by a **program** stored in the memory. The results are sent out through the **output unit**. All these actions are coordinated by the **control unit**. The arithmetic and logic unit and the control unit together form the **processor**; input and output together are called the **I/O unit**.

The information handled by a computer is of two kinds:

- **Instructions (machine instructions):** commands that control the transfer of information within the computer and between the computer and its I/O devices, and that say which arithmetic and logic operations are to be done. A list of instructions that performs a task is a **program**.
- **Data:** numbers and characters used as operands by the instructions. Data are coded in binary. Numbers use the binary (or BCD) form; characters use codes such as **ASCII** (7 bits) and **EBCDIC** (8 bits).

In the **stored-program** concept the instructions and the data are both kept in the memory. The processor fetches the instructions one after another and carries them out.

## 3.1.1 Input unit

The input unit reads data. The best known device is the **keyboard**. When a key is pressed, the letter or digit is changed to its binary code and sent over a cable to the memory or the processor. Other input devices are the mouse, joystick, trackball, touch screen, microphone and scanner.

## 3.1.2 Memory unit

The memory unit stores **programs and data**. There are two classes of storage.

- **Primary (main) memory:** a fast memory that works at electronic speed. **A program must be in the main memory while it is being executed.** It is made of a large number of semiconductor cells, each storing one bit. The cells are handled in groups of fixed size called **words**, and one word is read or written in one operation. Every word has an **address**. The number of bits in a word is the **word length**, usually 16 to 64 bits. A memory in which any location can be reached in a short, fixed time is a **random-access memory (RAM)**. The time to access one word is the **memory access time**, from a few nanoseconds to about 100 ns.
- **Cache memory:** small, very fast RAM units joined closely to the processor, usually on the same chip. They hold the parts of the program and data that are being used.
- **Secondary storage:** larger, cheaper and permanent, but slower. It is used for data and programs that are not needed all the time. Examples: magnetic disks, solid-state drives, optical disks, tapes.

## 3.1.3 Arithmetic and logic unit (ALU)

Most operations are done in the ALU: addition, subtraction, multiplication, division and comparison. To add two numbers that are in memory, they are brought into the processor and the ALU adds them. The sum may be stored in memory or kept in the processor. Operands brought into the processor are held in high-speed storage elements called **registers**. A register holds one word, and access to it is faster than access to the fastest cache.

## 3.1.4 Output unit

The output unit is the counterpart of the input unit. It sends the results to the outside world. Examples: monitor, printer, speaker. Some units do both input and output, for example a touch-screen display; this is the reason for the single name **I/O unit**.

## 3.1.5 Control unit

The control unit is the **nerve centre**. It sends control signals to the other units and senses their states. **Timing signals** decide when an action takes place. In practice the control circuits are spread over the whole machine, and a large set of control lines carries the signals.

**The operation of a computer in five points:**

1. It accepts programs and data through the input unit and stores them in the memory.
2. Information in the memory is fetched, under program control, into the ALU, where it is processed.
3. Processed information leaves through the output unit.
4. All activities are directed by the control unit.
5. Steps 2 and 3 are repeated for each instruction of the program.

# 3.2 Basic Operational Concepts

A typical instruction is `Add LOCA, R0`. It adds the operand at memory location LOCA to the operand in register R0 and puts the sum into R0. The contents of LOCA do not change; the old contents of R0 are overwritten. It needs these steps:

1. The instruction is fetched from the memory into the processor.
2. The operand at LOCA is fetched and added to the contents of R0.
3. The sum is stored in R0.

This instruction combines a memory access with an ALU operation. In many computers these are done by separate instructions, for better performance:

```
Load  LOCA, R1
Add   R1, R0
```

The first moves the contents of LOCA into R1. The second adds R1 to R0. The old contents of R1 are lost, but R0 gets the same sum.

## 3.2.1 Connections between the processor and the memory

:::fig Connections between the processor and the memory
type: draw
size: 460 210
poly 145 178 315 178 315 204 145 204 thin fill=cream
text 230 188.1 "Memory" center bold size=8
poly 75 7 385 7 385 151 75 151 thin fill=grey
text 130 13.4 "Processor" center bold size=7.6
poly 139 119 201 119 201 139 139 139 thin fill=blue
text 170 126.3 "MAR" center bold size=7.6
poly 259 119 321 119 321 139 259 139 thin fill=blue
text 290 126.3 "MDR" center bold size=7.6
poly 166.5 139 166.5 170.3 163 170.3 170 178 177 170.3 173.5 170.3 173.5 139 thin fill=grey
poly 290 139 283 146.7 286.5 146.7 286.5 170.3 283 170.3 290 178 297 170.3 293.5 170.3 293.5 146.7 297 146.7 thin fill=grey
text 160 158.4 "address" right size=7
text 301 158.4 "data" left size=7
line 80 103 380 103 navy thick
text 330 106.4 "internal paths" left size=6.6
poly 92 60 148 60 148 82 92 82 thin fill=blue
text 120 68.3 "PC" center bold size=7.6
poly 92 26 148 26 148 48 92 48 thin fill=blue
text 120 34.3 "IR" center bold size=7.6
poly 161 26 231 26 231 48 161 48 thin fill=cream
text 196 34.3 "Control" center bold size=7.6
poly 259 64.5 321 64.5 321 81.5 259 81.5 thin fill=blue
text 290 70.4 "R0" center bold size=7.2
poly 259 47.5 321 47.5 321 64.5 259 64.5 thin fill=blue
text 290 53.4 "R1" center bold size=7.2
poly 259 30.5 321 30.5 321 47.5 259 47.5 thin fill=white
text 290 36.4 "..." center bold size=7.2
poly 259 13.5 321 13.5 321 30.5 259 30.5 thin fill=blue
text 290 19.4 "Rn−1" center bold size=7.2
poly 345 75 379 85 379 43 345 53 345 60 351 64 345 68 fill=pink
text 365 61.4 "ALU" center bold size=7.2
line 170 119 170 103 navy
line 290 119 290 103 navy
dot 170 103
dot 290 103
dot 120 103
line 120 82 120 103 navy
line 290 81.5 290 103 navy
line 362 80 362 103 navy
dot 362 103
pline 92.0 37 86.0 37 86.0 103 navy
dot 86 103
arrow 148 37 161 37 navy
arrow 231 37 250 37 navy
text 326 27.4 "n general-purpose" left size=6
text 326 19.4 "registers" left size=6
:::

| Register | Full name | Function |
|---|---|---|
| **IR** | Instruction register | Holds the instruction that is being executed. Its output goes to the control circuits |
| **PC** | Program counter | Holds the memory address of the **next** instruction to be fetched |
| **MAR** | Memory address register | Holds the address of the location to be accessed |
| **MDR** | Memory data register | Holds the data to be written into, or read from, that location |
| **R0 to Rn−1** | General-purpose registers | Hold operands, results and addresses |

## 3.2.2 Typical operating steps

1. The program is placed in the memory (through the input unit), and the PC is set to the address of the **first instruction**.
2. The contents of the PC are moved to the **MAR**, and a **Read** signal is sent to the memory.
3. After the access time, the instruction arrives in the **MDR**. It is moved to the **IR**. It can now be decoded and executed.
4. If an operand is in memory, its address is sent to the MAR and a Read is started. The operand arrives in the MDR and is moved to the ALU.
5. The ALU does the operation.
6. If the result goes to the memory, it is put in the MDR, its address in the MAR, and a **Write** is started.
7. At some point during these steps the PC is increased, so that it points to the **next instruction**. As soon as the present instruction is finished, a new fetch may begin.

:::note Example 1 (tracing an instruction)
The instruction `Add LOCA, R0` is at address 1000 and each instruction is one word of 4 bytes. LOCA is at address 5000 and holds 25. R0 holds 40. Show the contents of the registers.

| Step | PC | MAR | MDR | IR | R0 |
|---|---|---|---|---|---|
| Start | 1000 | ? | ? | ? | 40 |
| Address of the instruction sent | 1000 | 1000 | ? | ? | 40 |
| Instruction read | 1000 | 1000 | Add LOCA, R0 | ? | 40 |
| Instruction moved, PC increased | 1004 | 1000 | Add LOCA, R0 | Add LOCA, R0 | 40 |
| Operand read | 1004 | 5000 | 25 | Add LOCA, R0 | 40 |
| Addition | 1004 | 5000 | 25 | Add LOCA, R0 | **65** |
:::

## 3.2.3 Interrupts

Normal execution may be stopped if a device needs urgent service. For example, a monitoring device in an industrial process may find a dangerous condition. The device sends an **interrupt signal**, which is a request for service by the processor. The processor executes an **interrupt-service routine**. Before that, its internal state (the PC, the general registers and some control information) is **saved in memory**. When the routine is over, the state is restored and the interrupted program goes on.

# 3.3 Bus Structures

The parts of a computer must be connected. A **bus** is a group of lines that serves as a connecting path for several devices. Besides the **data lines**, a bus must have lines for **addresses and control**. To give good speed, all the bits of a word are moved **in parallel**, one bit on each line.

The simplest way is a **single bus**: all units are connected to it.

:::fig Single-bus structure
type: draw
size: 460 81.6
line 40 21.6 420 21.6 navy thick
text 230 7 "single bus (data, address and control lines)" center italic size=7
poly 43 47.6 117 47.6 117 75.6 43 75.6 thin fill=blue
text 80 58.9 "Input" center bold size=7.6
poly 80 23.6 73 31.3 76.5 31.3 76.5 39.9 73 39.9 80 47.6 87 39.9 83.5 39.9 83.5 31.3 87 31.3 thin fill=grey
poly 143 47.6 217 47.6 217 75.6 143 75.6 thin fill=blue
text 180 58.9 "Output" center bold size=7.6
poly 180 23.6 173 31.3 176.5 31.3 176.5 39.9 173 39.9 180 47.6 187 39.9 183.5 39.9 183.5 31.3 187 31.3 thin fill=grey
poly 243 47.6 317 47.6 317 75.6 243 75.6 thin fill=cream
text 280 58.9 "Memory" center bold size=7.6
poly 280 23.6 273 31.3 276.5 31.3 276.5 39.9 273 39.9 280 47.6 287 39.9 283.5 39.9 283.5 31.3 287 31.3 thin fill=grey
poly 343 47.6 417 47.6 417 75.6 343 75.6 thin fill=pink
text 380 58.9 "Processor" center bold size=7.6
poly 380 23.6 373 31.3 376.5 31.3 376.5 39.9 373 39.9 380 47.6 387 39.9 383.5 39.9 383.5 31.3 387 31.3 thin fill=grey
:::

| Point | Single bus | Multiple buses |
|---|---|---|
| Transfers at one time | Only one, so only two units can use the bus | Two or more together |
| Cost | Low | Higher |
| Flexibility | Peripheral devices are easily attached | Less simple |
| Performance | Lower | Better |

**Buffer registers.** The devices on a bus differ widely in speed: a keyboard is very slow, a disk is much faster, the processor and memory are the fastest. If the bus were held for a slow device, all others would wait. So each device has a **buffer register** that holds the information during the transfer. For example, the processor sends a character to the buffer of a printer over the bus, quickly. Then the printer prints it without the bus and without the processor, and both are free for other work.

# 3.4 Performance

The most important measure of a computer is **how quickly it can execute programs**. Speed depends on the **hardware**, on the **machine instructions** and on the **compiler**, which translates programs from a high-level language. For the best result all three must be designed together.

- **Elapsed time:** the total time from the start to the end of a program. It depends on the speed of the processor, the disk, the printer and so on, and measures the whole system.
- **Processor time:** the time during which the processor works on the program. It depends on the hardware that takes part in executing instructions: mainly the processor, the cache and the main memory.

:::fig The processor cache
type: draw
size: 460 93
poly 38 25 122 25 122 69 38 69 thin fill=cream
text 80 48.6 "Main" center bold size=7.6
text 80 40 "memory" center bold size=7.6
poly 240 7 420 7 420 87 240 87 thin fill=grey
poly 250 27 320 27 320 67 250 67 thin fill=green
text 285 48.6 "Cache" center bold size=7.6
text 285 40 "memory" center bold size=7.6
poly 345 27 411 27 411 67 345 67 thin fill=blue
text 378 44.3 "Processor" center bold size=7.6
poly 320 47 327.7 54 327.7 50.5 337.3 50.5 337.3 54 345 47 337.3 40 337.3 43.5 327.7 43.5 327.7 40 thin fill=grey
poly 122 47 130.8 55 130.8 51 241.2 51 241.2 55 250 47 241.2 39 241.2 43 130.8 43 130.8 39 thin fill=grey
text 182 58.4 "bus" center bold size=7.4
text 330 12.4 "one chip" center italic size=6.8
:::

At the start, instructions and data are in the main memory. As they are fetched over the bus, a copy is put into the **cache**. If the same instruction or data item is needed again, it is read from the cache, which is much faster. So a program runs faster if there is less traffic between the main memory and the processor.

## 3.4.1 Processor clock

The processor circuits are controlled by a timing signal called the **clock**. The clock gives regular intervals called **clock cycles**. To execute an instruction, the processor divides the work into **basic steps**, each of which can be finished in one clock cycle.

If the length of one cycle is P, the **clock rate** is **R = 1/P** cycles per second. One cycle per second is a **hertz (Hz)**. A rate of 500 million cycles per second is 500 MHz, and the cycle is 2 ns. A rate of 1250 million is 1.25 GHz, and the cycle is 0.8 ns.

## 3.4.2 Basic performance equation

Let

- **T** = processor time needed to execute a program,
- **N** = number of machine instructions **executed** (not the number in the program, because loops repeat instructions),
- **S** = average number of basic steps (clock cycles) per instruction,
- **R** = clock rate in cycles per second.

Then the **basic performance equation** is

**T = (N × S) / R**

To make T small, reduce N and S and increase R. But N, S and R are **not independent**: changing one may change another. For example, a new feature that lowers N may need more steps per instruction. The value of S here is the average number of steps when instructions are done one after another.

:::note Example 2 (processor time)
A program needs 6 × 10^{8} machine instructions, each with 4 basic steps on the average. The clock rate is 1.5 GHz. Find the clock period and the processor time.
P = 1/R = 1/(1.5 × 10^{9}) = **0.667 ns**.
T = N × S/R = 6 × 10^{8} × 4/(1.5 × 10^{9}) = **1.6 s**.
:::

:::note Example 3 (comparing two designs)
Compiler A makes a program that executes 5 × 10^{8} instructions with S = 4. Compiler B uses simpler instructions: N = 6.5 × 10^{8} with S = 2.5. The clock is 2 GHz in both. Which is better?
T_{A} = 5 × 10^{8} × 4/(2 × 10^{9}) = 1.0 s. T_{B} = 6.5 × 10^{8} × 2.5/(2 × 10^{9}) = 0.8125 s.
**B is faster** by 1.0/0.8125 = **1.23 times**, though it executes 30% more instructions.
:::

## 3.4.3 Pipelining and superscalar operation

So far it was assumed that instructions are executed one after another. A large improvement comes from **overlapping** the execution of successive instructions. This is called **pipelining**. While the ALU adds the numbers of one instruction, the next instruction can already be read from the memory. In the ideal case one instruction finishes in **every clock cycle**, so the **effective value of S is 1** although each instruction still needs several steps.

If the processor has **several functional units**, more than one instruction can be started in the same cycle. This is **superscalar execution**. Then the effective value of S can be **less than 1**. The results must be the same as with one-by-one execution of the program.

## 3.4.4 Clock rate

There are two ways to increase R:

1. **Improve the IC technology.** The logic circuits become faster, so each basic step takes less time and P becomes smaller.
2. **Reduce the work done in one basic step**, which also allows a smaller P. But if the operations of an instruction stay the same, the number of steps S may go up.

If only the technology is improved, all parts of T that depend on the processor improve by the same factor. The time for a main memory access does not. The **cache** hides much of this difference.

## 3.4.5 Instruction set: CISC and RISC

The instruction set decides how the work is divided between N and S in T = N × S/R. There are two styles.

- **RISC (reduced instruction set computer):** simple instructions, each with a small number of steps. N is large, S is small. Pipelining is easy.
- **CISC (complex instruction set computer):** complex instructions that do more work each. N is smaller and S is larger. With pipelining, complex instructions also can reach an effective S near 1, but it is much harder to do.

| Point | RISC | CISC |
|---|---|---|
| Instructions | Few and simple | Many, some are complex |
| Length of an instruction | Fixed, usually one word | Variable, one or more words |
| Memory operands | Only Load and Store use the memory | Many instructions may use memory operands |
| Arithmetic | On registers only | On registers or memory locations |
| Addressing modes | Few | Many |
| Registers | Many | Fewer |
| Control unit | Mostly hardwired | Often microprogrammed |
| Number of instructions N | Larger | Smaller |
| Steps per instruction S | Small, near 1 with a pipeline | Larger |
| Pipelining | Easy | Difficult |
| Examples | ARM, MIPS, RISC-V | Intel x86, VAX |

:::note Example 4 (RISC or CISC?)
A program needs 4 × 10^{8} instructions with S = 4 on a CISC processor, and 6 × 10^{8} instructions with an effective S = 1.5 on a pipelined RISC processor. Both have a 2 GHz clock. Which one is faster?
CISC: T = N × S/R = 4 × 10^{8} × 4/(2 × 10^{9}) = **0.8 s**.
RISC: T = 6 × 10^{8} × 1.5/(2 × 10^{9}) = **0.45 s**.
The RISC processor is 0.8/0.45 = **1.78 times** as fast, although it executes more instructions.
:::

## 3.4.6 Compiler

A compiler translates a high-level program into machine instructions. A good **optimizing compiler** reduces the product **N × S**. It chooses suitable instructions and rearranges them so that the pipeline is used well. The compiler and the processor should be designed together.

## 3.4.7 Performance measurement

It is hard to compute T, because N and S are not easily known. So computers are compared by running standard programs called **benchmarks**. At first, small artificial programs were used, but they do not show the performance of real applications. Now real application programs are used. The organization **SPEC** (Standard Performance Evaluation Corporation; the textbook calls it System Performance Evaluation Corporation) selects and publishes them, for example game playing, compilers, databases and scientific calculations.

Each program is run on the computer under test and on a **reference computer**:

**SPEC rating = (running time on the reference computer) / (running time on the computer under test)**

A rating of 50 means that the computer is 50 times as fast as the reference for this program. The test is repeated for all the programs, and the **geometric mean** is taken. For n programs with ratings SPEC_{1} to SPEC_{n}:

**Overall SPEC rating = (SPEC_{1} × SPEC_{2} × ... × SPEC_{n})^{1/n}**

The rating is a measure of the **combined effect** of the processor, the memory, the compiler and the operating system.

:::note Example 5 (SPEC rating)
Four programs take 600 s, 900 s, 320 s and 1000 s on the reference computer, and 20 s, 25 s, 10 s and 40 s on the computer under test. Find the overall SPEC rating.
Ratings: 600/20 = 30, 900/25 = 36, 320/10 = 32, 1000/40 = 25.
Product = 30 × 36 × 32 × 25 = 864 000. Fourth root = **30.49**.
The computer is about 30.5 times as fast as the reference.
:::

# 3.5 Memory Locations and Addresses

The memory consists of many millions of storage cells, each of which holds **one bit**. The bits are handled in groups of n bits, called **words**; n is the **word length**. A 32-bit word can hold one signed number in 2's complement form or **four ASCII characters** of 8 bits each. A group of 8 bits is a **byte**.

:::fig Two uses of a 32-bit word
type: draw
size: 460 85
poly 56 45.6 184 45.6 184 65.6 56 65.6 thin fill=white
text 72 53 "b31" center size=7
line 84 45.6 84 65.6 thin
text 96 53 "b30" center size=7
line 108 45.6 108 65.6 thin
text 120 53 "..." center size=7
line 132 45.6 132 65.6 thin
text 144 53 "b1" center size=7
line 156 45.6 156 65.6 thin
text 168 53 "b0" center size=7
text 120 73 "one 32-bit word" center bold size=7.4
arrow 68 37.6 68 45.6 thin
text 80 27 "sign bit: 0 for positive, 1 for negative" left size=6.8
pline 68.0 37.6 68.0 29.6 77.0 29.6 thin
text 120 7 "(a) a signed number" center bold size=7.2
poly 259 45.6 301 45.6 301 65.6 259 65.6 thin fill=cream
text 280 53.1 "8 bits" center size=7
text 280 35 "ASCII" center size=6.6
text 280 26 "character" center size=6.6
poly 301 45.6 343 45.6 343 65.6 301 65.6 thin fill=blue
text 322 53.1 "8 bits" center size=7
text 322 35 "ASCII" center size=6.6
text 322 26 "character" center size=6.6
poly 343 45.6 385 45.6 385 65.6 343 65.6 thin fill=cream
text 364 53.1 "8 bits" center size=7
text 364 35 "ASCII" center size=6.6
text 364 26 "character" center size=6.6
poly 385 45.6 427 45.6 427 65.6 385 65.6 thin fill=blue
text 406 53.1 "8 bits" center size=7
text 406 35 "ASCII" center size=6.6
text 406 26 "character" center size=6.6
text 343 73 "one 32-bit word" center bold size=7.4
text 343 7 "(b) four characters" center bold size=7.2
:::

To store or fetch a word, a distinct **address** is needed for each location. With **k-bit addresses**, the addresses 0 to 2^{k} − 1 form the **address space** of the computer.

| Address bits | Locations | Name |
|---|---|---|
| 10 | 1024 | 1K |
| 20 | 1 048 576 | 1M |
| 24 | 16 777 216 | 16M |
| 30 | 1 073 741 824 | 1G |
| 32 | 4 294 967 296 | 4G |

## 3.5.1 Byte addressability

It is not practical to give an address to every bit. In most computers successive addresses refer to successive **bytes**. This is a **byte-addressable memory**. If the word length is 32 bits, successive words are at the addresses **0, 4, 8, 12, ...**, and each word has four bytes.

## 3.5.2 Big-endian and little-endian assignments

There are two ways to give byte addresses inside a word:

- **Big-endian:** lower byte addresses are used for the **more significant** bytes (the leftmost bytes) of the word.
- **Little-endian:** lower byte addresses are used for the **less significant** bytes (the rightmost bytes) of the word.

In both, the word itself has the address of its lowest-numbered byte: 0, 4, 8, ...

:::fig Byte addresses inside a word: the two assignments
type: draw
size: 460 123
text 56 111 "word" center italic size=6.8
text 136 111 "byte addresses" center italic size=6.8
text 56 93 "0" center bold size=7.6
poly 70 85.6 102 85.6 102 105.6 70 105.6 thin fill=cream
text 86 92.9 "0" center size=7.6
poly 102 85.6 134 85.6 134 105.6 102 105.6 thin fill=blue
text 118 92.9 "1" center size=7.6
poly 134 85.6 166 85.6 166 105.6 134 105.6 thin fill=cream
text 150 92.9 "2" center size=7.6
poly 166 85.6 198 85.6 198 105.6 166 105.6 thin fill=blue
text 182 92.9 "3" center size=7.6
text 56 73 "4" center bold size=7.6
poly 70 65.6 102 65.6 102 85.6 70 85.6 thin fill=blue
text 86 72.9 "4" center size=7.6
poly 102 65.6 134 65.6 134 85.6 102 85.6 thin fill=cream
text 118 72.9 "5" center size=7.6
poly 134 65.6 166 65.6 166 85.6 134 85.6 thin fill=blue
text 150 72.9 "6" center size=7.6
poly 166 65.6 198 65.6 198 85.6 166 85.6 thin fill=cream
text 182 72.9 "7" center size=7.6
text 56 53 "8" center bold size=7.6
poly 70 45.6 102 45.6 102 65.6 70 65.6 thin fill=cream
text 86 52.9 "8" center size=7.6
poly 102 45.6 134 45.6 134 65.6 102 65.6 thin fill=blue
text 118 52.9 "9" center size=7.6
poly 134 45.6 166 45.6 166 65.6 134 65.6 thin fill=cream
text 150 52.9 "10" center size=7.6
poly 166 45.6 198 45.6 198 65.6 166 65.6 thin fill=blue
text 182 52.9 "11" center size=7.6
text 136 31 "..." center size=8
text 86 23 "most significant" center size=6.2
text 182 23 "least significant" center size=6.2
text 136 7 "(a) big-endian" center bold size=7.4
text 266 111 "word" center italic size=6.8
text 346 111 "byte addresses" center italic size=6.8
text 266 93 "0" center bold size=7.6
poly 280 85.6 312 85.6 312 105.6 280 105.6 thin fill=cream
text 296 92.9 "3" center size=7.6
poly 312 85.6 344 85.6 344 105.6 312 105.6 thin fill=blue
text 328 92.9 "2" center size=7.6
poly 344 85.6 376 85.6 376 105.6 344 105.6 thin fill=cream
text 360 92.9 "1" center size=7.6
poly 376 85.6 408 85.6 408 105.6 376 105.6 thin fill=blue
text 392 92.9 "0" center size=7.6
text 266 73 "4" center bold size=7.6
poly 280 65.6 312 65.6 312 85.6 280 85.6 thin fill=blue
text 296 72.9 "7" center size=7.6
poly 312 65.6 344 65.6 344 85.6 312 85.6 thin fill=cream
text 328 72.9 "6" center size=7.6
poly 344 65.6 376 65.6 376 85.6 344 85.6 thin fill=blue
text 360 72.9 "5" center size=7.6
poly 376 65.6 408 65.6 408 85.6 376 85.6 thin fill=cream
text 392 72.9 "4" center size=7.6
text 266 53 "8" center bold size=7.6
poly 280 45.6 312 45.6 312 65.6 280 65.6 thin fill=cream
text 296 52.9 "11" center size=7.6
poly 312 45.6 344 45.6 344 65.6 312 65.6 thin fill=blue
text 328 52.9 "10" center size=7.6
poly 344 45.6 376 45.6 376 65.6 344 65.6 thin fill=cream
text 360 52.9 "9" center size=7.6
poly 376 45.6 408 45.6 408 65.6 376 65.6 thin fill=blue
text 392 52.9 "8" center size=7.6
text 346 31 "..." center size=8
text 296 23 "most significant" center size=6.2
text 392 23 "least significant" center size=6.2
text 346 7 "(b) little-endian" center bold size=7.4
:::

:::note Example 6 (byte order)
The 32-bit number 1A2B3C4D (hexadecimal) is stored at address 1000 in a byte-addressable memory. Show the bytes for both assignments.

| Byte address | Big-endian | Little-endian |
|---|---|---|
| 1000 | 1A | 4D |
| 1001 | 2B | 3C |
| 1002 | 3C | 2B |
| 1003 | 4D | 1A |

A character string is stored the same way in both, one character after another at rising addresses. So a program that writes a number as a word and reads it as bytes gives different results on the two kinds of machine.
:::

## 3.5.3 Word alignment

Word locations have **aligned addresses** if they begin at a byte address that is a **multiple of the number of bytes in a word**.

| Word length | Aligned addresses |
|---|---|
| 16 bits (2 bytes) | 0, 2, 4, 6, ... |
| 32 bits (4 bytes) | 0, 4, 8, 12, ... |
| 64 bits (8 bytes) | 0, 8, 16, 24, ... |

There is no fundamental reason why words cannot begin at any address; such words are **unaligned**. Reading an unaligned word usually takes two memory accesses, so most computers use aligned words.

## 3.5.4 Numbers, characters and strings

- A **number** usually occupies one word. It is accessed by its word address.
- A **character** occupies one byte and is accessed by its byte address.
- A **character string** may have any length. The address of its first character marks the beginning. The end is shown by a special **end-of-string control character** as the last character, or by a separate location or register that holds the **length** in bytes.

# 3.6 Memory Operations

Both the program and its operands are in the memory. Two basic operations are needed:

- **Load (Read or Fetch):** transfers a **copy** of the contents of a memory location to the processor. The memory contents do not change. The processor sends the address and requests a read; the memory reads the data and sends it to the processor.
- **Store (Write):** transfers information from the processor to a memory location. The old contents of that location are **destroyed**. The processor sends the address, the data and a write request.

One word or one byte can be transferred in one operation. The processor registers send or receive the data.

# 3.7 Instructions and Instruction Sequencing

A computer must have instructions for four types of operations:

1. Data transfers between the memory and the processor registers.
2. Arithmetic and logic operations on data.
3. Program sequencing and control.
4. I/O transfers.

## 3.7.1 Register transfer notation (RTN)

Locations are given by names: LOC, PLACE, A, VAR2 for memory; R0, R5 for registers; DATAIN, OUTSTATUS for I/O registers. **Square brackets mean "contents of"**.

- **R1 ← [LOC]**: the contents of memory location LOC are transferred to register R1.
- **R3 ← [R1] + [R2]**: the contents of R1 and R2 are added and the sum is placed in R3.

The right-hand side is always a **value**, and the left-hand side is the **name of a location** where the value is placed.

## 3.7.2 Assembly language notation

| RTN | Assembly language |
|---|---|
| R1 ← [LOC] | `Move LOC, R1` |
| R3 ← [R1] + [R2] | `Add R1, R2, R3` |

In this notation the **sources are written first and the destination last**.

## 3.7.3 Basic instruction types

Consider the statement **C = A + B** of a high-level language, that is C ← [A] + [B], where A, B, C are memory locations.

| Type | General form | Program for C = A + B |
|---|---|---|
| **Three-address** | `Operation Source1, Source2, Destination` | `Add A, B, C` |
| **Two-address** | `Operation Source, Destination` | `Move B, C` then `Add A, C` |
| **One-address** (accumulator) | `Operation Operand` | `Load A`, `Add B`, `Store C` |
| **Zero-address** (stack) | `Operation` | `Push A`, `Push B`, `Add`, `Pop C` |

- A three-address instruction needs three memory addresses. With 32-bit addresses it does not fit into one word.
- In a one-address instruction the second operand is understood to be in a register called the **accumulator**. `Add B` means AC ← [AC] + [B].
- In a zero-address instruction the operands are at the top of a structure called a **pushdown stack**.

**General-purpose registers.** Modern computers have 8 to 64 or more registers. Access to a register is much faster than to memory, and a register needs only a few bits in the instruction (5 bits for 32 registers). So frequently used values are kept in registers. If arithmetic is allowed only on operands in registers:

```
Move  A, R0
Move  B, R1
Add   R0, R1
Move  R1, C
```

If one operand may be in memory:

```
Move  A, R0
Add   B, R0
Move  R0, C
```

:::note Example 7 (one expression, four machines)
Write programs for X = (A + B) × (C − D).
**Three-address:** `Add A, B, R1`; `Subtract C, D, R2`; `Multiply R1, R2, X`, where `Subtract C, D, R2` gives R2 ← [C] − [D].
**Two-address:** `Move A, R1`; `Add B, R1`; `Move C, R2`; `Subtract D, R2`; `Multiply R1, R2`; `Move R2, X`.
**One-address:** `Load A`; `Add B`; `Store T`; `Load C`; `Subtract D`; `Multiply T`; `Store X`.
**Zero-address:** `Push A`; `Push B`; `Add`; `Push C`; `Push D`; `Subtract`; `Multiply`; `Pop X`.
The number of instructions is 3, 6, 7 and 8: with fewer addresses in each instruction the program becomes longer.
:::

## 3.7.4 Instruction execution and straight-line sequencing

Take C ← [A] + [B] with a 32-bit word, byte-addressable memory, and each instruction in one word. The program starts at address i.

:::fig A program for C = A + B placed in the memory
type: draw
size: 460 176.9
poly 155 143 285 143 285 160 155 160 thin fill=blue
text 220 148.9 "Move A, R0" center size=7.2
text 149 148.9 "i" right bold size=7.4
poly 155 126 285 126 285 143 155 143 thin fill=blue
text 220 131.9 "Add B, R0" center size=7.2
text 149 131.9 "i + 4" right bold size=7.4
poly 155 109 285 109 285 126 155 126 thin fill=blue
text 220 114.9 "Move R0, C" center size=7.2
text 149 114.9 "i + 8" right bold size=7.4
poly 155 92 285 92 285 109 155 109 thin fill=white
text 220 97.9 "..." center size=7.2
text 149 97.9 "" right bold size=7.4
poly 155 75 285 75 285 92 155 92 thin fill=cream
text 220 80.9 "value of A" center size=7.2
text 149 80.9 "A" right bold size=7.4
poly 155 58 285 58 285 75 155 75 thin fill=white
text 220 63.9 "..." center size=7.2
text 149 63.9 "" right bold size=7.4
poly 155 41 285 41 285 58 155 58 thin fill=cream
text 220 46.9 "value of B" center size=7.2
text 149 46.9 "B" right bold size=7.4
poly 155 24 285 24 285 41 155 41 thin fill=white
text 220 29.9 "..." center size=7.2
text 149 29.9 "" right bold size=7.4
poly 155 7 285 7 285 24 155 24 thin fill=green
text 220 12.9 "result" center size=7.2
text 149 12.9 "C" right bold size=7.4
arrow 100 151.5 130 151.5 navy
text 97 148.9 "start here" right italic size=7
pline 290.0 159.5 298.0 159.5 298.0 109.5 290.0 109.5 thin
text 303 131.9 "program: 3 instructions, 4 bytes each" left size=7
pline 290.0 91.5 298.0 91.5 298.0 7.5 290.0 7.5 thin
text 303 46.9 "data" left size=7
text 220 164.9 "contents of the memory" center italic size=7
:::

To begin, the address of the first instruction, i, is placed in the **PC**. The processor then fetches and executes instructions **one at a time in the order of increasing addresses**. This is **straight-line sequencing**. During each instruction the PC is increased by 4.

Executing one instruction has two phases:

1. **Instruction fetch:** the instruction is read from the memory location whose address is in the PC, and placed in the **IR**.
2. **Instruction execute:** the instruction in the IR is examined to find which operation is to be done. The processor then does it: it fetches operands from memory or registers, does an arithmetic or logic operation, and stores the result.

## 3.7.5 Branching

To add n numbers at the locations NUM1, NUM2, ..., NUMn, a straight-line program needs one Add instruction for each number:

```
          Move   NUM1, R0
          Add    NUM2, R0
          Add    NUM3, R0
          ...
          Add    NUMn, R0
          Move   R0, SUM
```

A **loop** is much shorter. The number of entries n is stored at location N, and R1 is used as a counter.

```
          Move       N, R1
          Clear      R0
LOOP      Determine the address of the next number
          and add the next number to R0
          Decrement  R1
          Branch>0   LOOP
          Move       R0, SUM
```

`Decrement R1` subtracts 1 from R1 each time. A **branch instruction** loads a new value into the PC. The processor then fetches the instruction at this new address, the **branch target**, instead of the next one. `Branch>0` is a **conditional branch**: it branches to LOOP only if the result of the instruction just before it is greater than zero. If the condition is not satisfied, the PC is increased in the normal way.

:::fig Flow of the loop with a conditional branch
type: draw
size: 460 155
poly 145 129 315 129 315 149 145 149 thin fill=blue
text 230 136.4 "Move N, R1 ; Clear R0" center size=7.2
poly 145 84 315 84 315 110 145 110 thin fill=cream
text 230 98.7 "LOOP: find the address of the next" center size=7.2
text 230 90.1 "number and add it to R0" center size=7.2
poly 145 51 315 51 315 71 145 71 thin fill=cream
text 230 58.4 "Decrement R1" center size=7.2
poly 230 43 290 25 230 7 170 25 fill=pink
text 230 22.4 "result > 0 ?" center bold size=7.2
arrow 230 129 230 110 navy
arrow 230 84 230 71 navy
arrow 230 51 230 43 navy
pline 170.0 25 110.0 25 110.0 97 navy
arrow 110 97 145 97 navy
text 152 28.4 "yes" center bold size=7.2
text 82 60.4 "PC gets the" center size=6.8
text 82 51.4 "branch target" center size=6.8
arrow 290 25 336 25 navy
text 306 28.4 "no" center bold size=7.2
poly 338 15 434 15 434 35 338 35 thin fill=green
text 386 22.4 "Move R0, SUM" center size=7.2
:::

## 3.7.6 Condition codes

The processor records some facts about the result of an operation for use by later conditional branches. They are kept in single bits called **condition code flags**, usually grouped in a **condition code register** or **status register**.

| Flag | Name | Set to 1 if ... |
|---|---|---|
| **N** | Negative | the result is negative |
| **Z** | Zero | the result is 0 |
| **V** | Overflow | arithmetic overflow occurs |
| **C** | Carry | a carry-out results from the operation |

Otherwise the flag is cleared to 0. `Branch>0` tests N and Z: the branch is taken if neither is 1.

:::note Example 8 (flags)
Two 8-bit numbers are added. Find the flags for (a) 0110 0100 + 0011 1100 and (b) 1111 0110 + 0000 1010.
(a) 100 + 60: the sum is 1010 0000. N = 1, Z = 0, C = 0. Two positive numbers gave a negative result, so **V = 1**.
(b) −10 + 10: the sum is (1) 0000 0000. N = 0, **Z = 1**, **C = 1**, V = 0.
:::

## 3.7.7 Generating memory addresses

In the loop, the address of the operand must change in each pass. The address cannot be written directly in the Add instruction, because then the instruction itself would have to be changed. The answer is to keep the address in a **register** and to increase it by 4 each time. Different ways of giving the address of an operand are the subject of the next section.

# 3.8 Addressing Modes

The ways in which the location of an operand is specified in an instruction are called **addressing modes**. The **effective address (EA)** is the address of the operand.

| Name | Assembler syntax | Addressing function |
|---|---|---|
| Immediate | #Value | Operand = Value |
| Register | Ri | EA = Ri |
| Absolute (Direct) | LOC | EA = LOC |
| Indirect | (Ri) or (LOC) | EA = [Ri] or EA = [LOC] |
| Index | X(Ri) | EA = [Ri] + X |
| Base with index | (Ri, Rj) | EA = [Ri] + [Rj] |
| Base with index and offset | X(Ri, Rj) | EA = [Ri] + [Rj] + X |
| Relative | X(PC) | EA = [PC] + X |
| Autoincrement | (Ri)+ | EA = [Ri]; then increment Ri |
| Autodecrement | −(Ri) | Decrement Ri; then EA = [Ri] |

## 3.8.1 Variables and constants

- **Register mode:** the operand is the contents of a processor register, and the name of the register is in the instruction. `Add R1, R2`
- **Absolute mode:** the operand is in a memory location whose address is given in the instruction. `Move LOC, R2`. It is used for global variables.
- **Immediate mode:** the operand is given in the instruction itself. `Move #200, R0` puts the number 200 into R0. The sign # shows an immediate value. It is used only for a source operand, for constants.

A constant can be used for a statement like A = B + 6:

```
Move  B, R1
Add   #6, R1
Move  R1, A
```

## 3.8.2 Indirection and pointers

**Indirect mode:** the effective address is the contents of a register or memory location whose name appears in the instruction, in brackets. A register or location that holds the address of an operand is called a **pointer**.

`Add (R1), R0`: the processor uses the contents of R1 as the address, reads the operand there, and adds it to R0. `Add (A), R0`: the processor first reads the contents of A, uses this value as the address of a second read, and adds that operand to R0.

:::fig Indirect addressing
type: draw
size: 460 115.4
text 110 103.4 "(a) through a register" center bold size=7.4
poly 15 69 105 69 105 87 15 87 thin fill=cream
text 60 75.3 "Add (R1), R0" center bold size=7.4
text 60 45.4 "R1" center bold size=7.2
poly 30 25 90 25 90 43 30 43 thin fill=blue
text 60 31.3 "B" center bold size=7.6
poly 140 25 210 25 210 43 140 43 thin fill=green
text 175 31.3 "Operand" center bold size=7.4
poly 140 43 210 43 210 61 140 61 thin fill=white
poly 140 7 210 7 210 25 140 25 thin fill=white
arrow 90 34 140 34 navy
text 116 37.4 "B" center size=6.8
text 60 55.4 "" center size=6
arrow 60 69 60 55 navy
text 175 67.4 "memory" center italic size=6.8
text 213 31.4 "B" left bold size=7.4
text 345 103.4 "(b) through a memory location" center bold size=7.4
poly 235 69 325 69 325 87 235 87 thin fill=cream
text 280 75.3 "Add (A), R0" center bold size=7.4
poly 360 61 430 61 430 79 360 79 thin fill=blue
text 395 67.3 "B" center bold size=7.6
poly 360 43 430 43 430 61 360 61 thin fill=white
poly 360 25 430 25 430 43 360 43 thin fill=green
text 395 31.3 "Operand" center bold size=7.4
poly 360 7 430 7 430 25 360 25 thin fill=white
text 433 67.4 "A" left bold size=7.4
text 433 31.4 "B" left bold size=7.4
text 395 85.4 "memory" center italic size=6.8
arrow 325 74 360 70 navy
pline 360.0 66 346.0 62 346.0 38 navy
arrow 346 38 360 34 navy
:::

The loop for adding n numbers can now be written:

```
          Move       N, R1        ; counter
          Move       #NUM1, R2    ; address of the first number
          Clear      R0
LOOP      Add        (R2), R0
          Add        #4, R2       ; point to the next number
          Decrement  R1
          Branch>0   LOOP
          Move       R0, SUM
```

`Move #NUM1, R2` uses the immediate mode to put the **address** NUM1 into R2. In C, the statement `A = *B;` means the same as `Move B, R1` and `Move (R1), A`: B is a pointer.

## 3.8.3 Indexing and arrays

**Index mode:** the effective address is found by adding a **constant value** to the contents of a register. **EA = X + [Ri]**. The register is called the **index register**. The contents of the index register are not changed.

There are two ways to use it:

- the register holds the **address of the start** of a list and X is the **offset** (distance) of the operand: `Add 20(R1), R2`;
- X is the **address of the start** and the register holds the **offset**: `Add 1000(R1), R2`.

:::fig Two ways of using the index mode
type: draw
size: 460 133
text 112 121 "(a) offset in the instruction" center bold size=7.4
poly 12 90.6 108 90.6 108 108.6 12 108.6 thin fill=cream
text 60 96.9 "Add 20(R1), R2" center bold size=7.4
text 60 73 "R1" center bold size=7.2
poly 30 52.6 90 52.6 90 70.6 30 70.6 thin fill=blue
text 60 58.9 "1000" center bold size=7.6
poly 132 77.6 198 77.6 198 97.6 132 97.6 thin fill=blue
text 165 85.1 "start of list" center size=7
text 201 85 "1000" left bold size=7.2
poly 132 57.6 198 57.6 198 77.6 132 77.6 thin fill=white
text 165 65.1 "..." center size=7
text 201 65 "" left bold size=7.2
poly 132 37.6 198 37.6 198 57.6 132 57.6 thin fill=green
text 165 45.1 "Operand" center size=7
text 201 45 "1020" left bold size=7.2
poly 132 17.6 198 17.6 198 37.6 132 37.6 thin fill=white
text 201 25 "" left bold size=7.2
circle 110 47.6 7 thin fill=white
text 110 45 "+" center bold size=9
pline 90.0 61.6 110.0 61.6 navy
arrow 110 61.6 110 54.6 navy
arrow 117 47.6 132 47.6 navy
pline 80.0 37.6 110.0 37.6 110.0 40.6 navy
text 24 35 "20 = offset" left size=6.8
text 112 7 "EA = 1000 + 20 = 1020" center bold size=7.2
text 344 121 "(b) offset in the register" center bold size=7.4
poly 244 90.6 340 90.6 340 108.6 244 108.6 thin fill=cream
text 292 96.9 "Add 1000(R1), R2" center bold size=7.4
text 292 73 "R1" center bold size=7.2
poly 262 52.6 322 52.6 322 70.6 262 70.6 thin fill=blue
text 292 58.9 "20" center bold size=7.6
poly 364 77.6 430 77.6 430 97.6 364 97.6 thin fill=blue
text 397 85.1 "start of list" center size=7
text 433 85 "1000" left bold size=7.2
poly 364 57.6 430 57.6 430 77.6 364 77.6 thin fill=white
text 397 65.1 "..." center size=7
text 433 65 "" left bold size=7.2
poly 364 37.6 430 37.6 430 57.6 364 57.6 thin fill=green
text 397 45.1 "Operand" center size=7
text 433 45 "1020" left bold size=7.2
poly 364 17.6 430 17.6 430 37.6 364 37.6 thin fill=white
text 433 25 "" left bold size=7.2
circle 342 47.6 7 thin fill=white
text 342 45 "+" center bold size=9
pline 322.0 61.6 342.0 61.6 navy
arrow 342 61.6 342 54.6 navy
arrow 349 47.6 364 47.6 navy
pline 312.0 37.6 342.0 37.6 342.0 40.6 navy
text 256 35 "1000 = start" left size=6.8
text 344 7 "EA = 1000 + 20 = 1020" center bold size=7.2
:::

**Forms with two registers:**

- **Base with index, (Ri, Rj):** EA = [Ri] + [Rj]. The second register is called the base register. Both parts of the address can be changed.
- **Base with index and offset, X(Ri, Rj):** EA = [Ri] + [Rj] + X. It is useful for reaching an item inside a record of an array: one register gives the start of the array, the other the record, and X the item.

:::note Example 9 (marks of students)
Each student has a record of four words: student ID and the marks of three tests. The number of students n is at N, and the records start at LIST, 16 bytes each. Write a program that finds the sum of the marks of each test.
```
          Move       #LIST, R0
          Clear      R1
          Clear      R2
          Clear      R3
          Move       N, R4
LOOP      Add        4(R0), R1     ; test 1
          Add        8(R0), R2     ; test 2
          Add        12(R0), R3    ; test 3
          Add        #16, R0       ; next record
          Decrement  R4
          Branch>0   LOOP
          Move       R1, SUM1
          Move       R2, SUM2
          Move       R3, SUM3
```
The index mode with the offsets 4, 8 and 12 reaches the marks inside one record. Adding 16 to R0 moves to the next student.
:::

## 3.8.4 Relative addressing

**Relative mode:** the index mode with the **program counter** in place of a general register: **EA = [PC] + X**. The operand (or the branch target) is a distance X away from the present place in the program. X is a signed number.

Its most common use is in **branch instructions**. At the time of the address calculation the PC has already been increased, so it holds the address of the **next instruction**.

:::note Example 10 (branch offset)
`Branch>0 LOOP` is at address 1016 and LOOP is at address 1000. Each instruction has 4 bytes. Find the offset X.
When the target is calculated, PC = 1020. X = 1000 − 1020 = **−20**.
The offset does not depend on where the program is loaded. If the whole program is moved by 5000 bytes, the same X is still correct.
:::

## 3.8.5 Autoincrement and autodecrement

These modes are useful for items in successive memory locations.

- **Autoincrement mode, (Ri)+:** the EA is the contents of the register. **After** the operand is accessed, the register is automatically increased to point to the next item.
- **Autodecrement mode, −(Ri):** the register is **first** automatically decreased, and then its contents are used as the EA.

The step is the size of the operand: **1 for a byte, 2 for a 16-bit word, 4 for a 32-bit word**. With this mode the loop becomes shorter, because `Add #4, R2` is not needed:

```
          Move       N, R1
          Move       #NUM1, R2
          Clear      R0
LOOP      Add        (R2)+, R0
          Decrement  R1
          Branch>0   LOOP
          Move       R0, SUM
```

Autodecrement and autoincrement together make a **stack**: `Move item, −(SP)` pushes an item and `Move (SP)+, item` pops it.

:::note Example 11 (effective addresses)
R1 = 1200, R2 = 4600, PC = 1040 (after the fetch), and location 1200 contains 5000. Words have 4 bytes. Find the effective address of the memory operand in each case, and any change of a register.

| Instruction | Mode | Effective address |
|---|---|---|
| `Load 20(R1), R5` | Index | 1200 + 20 = **1220** |
| `Move #3000, R5` | Immediate | none: the operand 3000 is in the instruction |
| `Store R5, 30(R1, R2)` | Base with index and offset | 1200 + 4600 + 30 = **5830** |
| `Add −(R2), R5` | Autodecrement | 4600 − 4 = **4596**, R2 becomes 4596 |
| `Subtract (R1)+, R5` | Autoincrement | **1200**, then R1 becomes 1204 |
| `Move (1200), R5` | Indirect through memory | [1200] = **5000** |
| `Move 60(PC), R5` | Relative | 1040 + 60 = **1100** |
:::

:::note Example 12 (tracing the loop)
N = 4 and the numbers at NUM1 = 2000 onwards are 12, −5, 30, 8. Trace the autoincrement program.

| Pass | R2 before | Number added | R0 | R2 after | R1 after |
|---|---|---|---|---|---|
| 1 | 2000 | 12 | 12 | 2004 | 3 |
| 2 | 2004 | −5 | 7 | 2008 | 2 |
| 3 | 2008 | 30 | 37 | 2012 | 1 |
| 4 | 2012 | 8 | **45** | 2016 | 0 |

R1 is now 0, so the branch is not taken and SUM gets 45.
:::

:::fig Where the operand is found in each group of modes
type: cards
cols: 3
In the instruction | Immediate: #200 | blue
In a register | Register: R2 | green
Address in the instruction | Absolute: LOC | cream
Address in a register | Indirect (R1), autoincrement (R1)+, autodecrement −(R1) | pink
Address calculated | Index 20(R1), base with index (R1, R2), 30(R1, R2) | lav
Distance from the PC | Relative: 60(PC), used by branches | grey
:::

:::note Common mistakes in this module
- Use the same units in T = N × S/R: R in cycles per second, not in GHz.
- A SPEC rating is the time on the **reference computer** divided by the time on the test computer. A larger number is better.
- The overall SPEC rating is a geometric mean, not an average.
- Big-endian puts the **most significant** byte at the lowest address.
- Autoincrement uses the address first and then increases it. Autodecrement decreases first and then uses it.
- In `Move #200, R0` the number 200 is loaded. In `Move 200, R0` the contents of the location 200 are loaded.
:::

# 3.9 Practice (with answers)

:::panel
1. **A processor has a 2.5 GHz clock. What is the clock period?** 0.4 ns.
2. **N = 4 × 10^{8}, S = 5, T = 0.8 s. Find R.** R = N × S/T = 2.5 × 10^{9} = 2.5 GHz.
3. **A pipelined processor has an effective S = 1.25 instead of How much faster is it at the same clock?** 4 times.
4. **How many bytes can a 26-bit address reach in a byte-addressable memory?** 2^{26} = 64M bytes.
5. **Which addresses are aligned for 32-bit words: 1002, 2004, 3010, 4096?** 2004 and 4096 (multiples of 4).
6. **The bytes at 500 to 503 are 00, 00, 01, 2C. What is the number in a big-endian machine?** 0000012C = 300.
7. **R3 = What is the EA of 24(R3)?** 824.
8. **What is in R1 after `Move #LOC, R1` and after `Move LOC, R1`?** The address LOC; the contents of LOC.
9. **Which register always points to the next instruction?** The program counter.
10. **Ratings 16, 25 and 20 of three programs: overall SPEC rating?** (8000)^{1/3} = 20.
11. **Which style allows memory operands in arithmetic instructions, RISC or CISC?** CISC. In RISC only Load and Store use the memory.
12. **N falls from 10^{9} to 8 × 10^{8} and S rises from 1.2 to 1.8 at the same clock. Is the program faster?** No: N × S rises from 1.2 × 10^{9} to 1.44 × 10^{9}.
:::

# Quick Revision

:::panel
- Five units: input, memory, ALU, output, control. Processor = ALU + control.
- PC = next instruction, IR = present instruction, MAR = address, MDR = data.
- Bus: data, address and control lines. Buffer registers smooth out differences of speed.
- T = N × S/R. R = 1/P. Pipelining makes effective S near 1; superscalar below 1.
- SPEC rating = reference time / test time; overall = geometric mean.
- Byte-addressable: words at 0, 4, 8. Big-endian: most significant byte at the lowest address.
- Load copies from memory; Store overwrites memory.
- Instruction types: three-, two-, one-, zero-address.
- Two phases: fetch and execute. Branch loads the PC. Flags N, Z, V, C.
- EA: LOC; [Ri]; [Ri] + X; [Ri] + [Rj]; [Ri] + [Rj] + X; [PC] + X.
- Autoincrement: use, then increase. Autodecrement: decrease, then use.
- RISC: simple instructions of fixed length, Load/Store, easy pipelining. CISC: complex instructions, memory operands, smaller N.
:::

# 3.10 Important Exam Questions

:::panel
1. With a neat diagram, explain the functional units of a computer.
2. Explain the connections between the processor and the memory, with the function of each register.
3. List the steps needed to execute the instruction Add LOCA, R0.
4. Explain the single-bus structure. Why are buffer registers used?
5. Derive the basic performance equation. Explain how N, S and R affect the performance.
6. Explain the processor clock, clock rate and performance measurement with the SPEC rating.
7. Explain byte addressability, big-endian and little-endian assignments, and word alignment.
8. Explain memory operations and register transfer notation.
9. Explain three-address, two-address, one-address and zero-address instructions with an example.
10. Explain straight-line sequencing and branching with a program that adds n numbers.
11. What are condition codes? Explain the four common flags.
12. What is an addressing mode? Explain all the addressing modes with examples.
13. Differentiate between RISC and CISC instruction sets. How do they affect N and S in the performance equation?
:::
