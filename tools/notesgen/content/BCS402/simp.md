---
code: BCS402
subject: Microcontrollers
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with diagrams, code and worked examples. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so revise the complete notes too.
---

# Module 1: ARM Embedded Systems and ARM Processor Fundamentals

## RISC and ARM Design Philosophy :: Explain the RISC design philosophy with its four major design rules. Compare RISC and CISC. How does the ARM design philosophy suit embedded systems? [10 marks]

@1 sec 1.2

@no 1

**The ARM design philosophy**

@1 sec 1.3

**ARM instruction set for embedded systems**

@1 sec 1.3.1

## Embedded System Hardware and the AMBA Bus :: With a neat diagram, explain the hardware components of an ARM-based embedded device. Explain the ARM bus technology and the AMBA bus protocol. [10 marks]

@1 sec 1.4

**ARM bus technology**

@1 sec 1.4.1

**AMBA bus protocol**

@1 sec 1.4.2

**Interrupt controllers**

@1 table | Sends an interrupt signal

## Embedded System Software :: Explain the software components of an embedded system: the initialisation (boot) code, the operating system and the applications. What is memory remapping? [10 marks]

@1 sec 1.5

**1. Initialisation (boot) code**

@1 sec 1.5.1

**2. Operating system**

@1 sec 1.5.2

**3. Applications**

@1 sec 1.5.3

## ARM Core Dataflow Model and Registers :: With a neat diagram, explain the ARM core dataflow model. Explain the registers that are active in user mode. [10 marks]

@1 sec 1.6

**Registers in user mode**

@1 sec 1.7

## CPSR, Processor Modes and Banked Registers :: Draw the format of the current program status register and explain its fields. Explain the seven processor modes and the banked registers of ARM. [10 marks]

@1 sec 1.8

- **Condition flags (bits 31 to 28):** N = 1 if the result is negative, Z = 1 if it is zero, C = 1 on an unsigned carry, V = 1 on a signed overflow.
- **Interrupt masks:** I = 1 (bit 7) masks IRQ and F = 1 (bit 6) masks FIQ.
- **T (bit 5):** 1 for Thumb state, 0 for ARM state.
- **Mode[4:0]:** the processor mode.

In the short form of the cpsr, a **capital letter means that the bit is 1** and a small letter means 0. So nzCvqiFt_SVC means C = 1, F = 1 and supervisor mode, with all the other bits 0.

**Processor modes**

@1 sec 1.8.1

**Banked registers**

@1 table | r0 to r7 | same

@1 sec 1.8.2

@drop | User / System
@no 3

@1 ex 4

## The ARM Pipeline :: What is a pipeline? Explain the ARM7 three-stage pipeline with a diagram. Compare the pipelines of ARM7, ARM9 and ARM10, and list the pipeline executing characteristics. [8 marks]

@1 sec 1.9

## Vector Table and Core Extensions :: What are exceptions and interrupts? Write the ARM vector table. Explain the core extensions: cache and TCM, memory management and coprocessors. [10 marks]

@1 sec 1.10

**Core extensions**

@1 sec 1.11

**1. Cache and tightly coupled memory**

@1 sec 1.11.1

**2. Memory management**

@1 sec 1.11.2

**3. Coprocessors**

@1 sec 1.11.3

# Module 2: Introduction to the ARM Instruction Set

## Move Instructions and the Barrel Shifter :: Explain the MOV and MVN instructions. With a diagram, explain the barrel shifter and its operations LSL, LSR, ASR, ROR and RRX with examples. [10 marks]

**PRE** shows the registers and memory before the instruction, and **POST** shows them after it. In a cpsr value a capital letter means that the bit is 1: in `nzCvqiFt\_USER` only C and F are 1.

**Move instructions**

@2 sec 2.2.1

**Barrel shifter**

@2 sec 2.2.2

## Arithmetic, Logical and Comparison Instructions :: Explain the arithmetic, logical and comparison instructions of ARM with syntax and examples, showing the PRE and POST conditions. [10 marks]

**PRE** shows the registers and flags before the instruction, and **POST** shows them after it. In a cpsr value a capital letter means that the bit is 1: in `nzCvqiFt\_USER` only C and F are 1.

**1. Arithmetic instructions**

@2 sec 2.2.3

**2. Logical instructions**

@2 sec 2.2.4

**3. Comparison instructions**

@2 sec 2.2.5

## Multiply and Branch Instructions :: Explain the multiply and long multiply instructions. Explain the branch instructions B, BL, BX and BLX, with an example of a forward and a backward branch. [10 marks]

**Multiply instructions**

@2 sec 2.2.6

**Branch instructions**

@2 sec 2.3

## Load-Store Instructions and Stack Operations :: Explain the single-register load-store instructions with the three index methods. Explain multiple-register transfer and the stack operations of ARM. [10 marks]

@2 sec 2.4

**1. Single-register transfer**

@2 sec 2.4.1

**2. Multiple-register transfer**

@2 sec 2.4.2

**3. Swap**

@2 sec 2.4.3

@no 15

## Software Interrupt and Program Status Register Instructions :: What is SWI? Explain with an example what happens when it is executed, and how the handler finds the SWI number. Explain MRS and MSR, with the code to enable IRQ interrupts. [10 marks]

@2 sec 2.5

**Program status register instructions**

@2 sec 2.6

## Coprocessor Instructions and Loading Constants :: Explain the coprocessor instructions with syntax, and write the instruction to read the processor ID. How are 32-bit constants loaded into registers? [10 marks]

@2 sec 2.7

**Loading constants**

@2 sec 2.8

## Assembly Language Programs :: Write ARM assembly language programs (i) to find the sum of the first 10 integers, (ii) to find the largest number in an array of 32 numbers, (iii) to count the ones and zeros in two consecutive memory locations. [10 marks]

**(i) Sum of the first 10 integers**

@2 sec 2.10.3

**(ii) Largest number in an array of 32 numbers**

@2 sec 2.10.4

**(iii) Ones and zeros in two consecutive memory locations**

@2 sec 2.10.5

# Module 3: C Compilers and Optimization

## C Compilers and Basic C Data Types :: Give an overview of C compilers and optimization, with an example of what the compiler cannot know. Explain the basic C data types on ARM. [8 marks]

@3 sec 3.1

@drop The examples below assume

**Basic C data types**

@3 sec 3.2

## Local Variable Types :: Why are char and short not suitable for local variables on ARM? Explain with C code and the compiled assembly code of a checksum function. [10 marks]

@3 sec 3.2.1

## Function Argument Types and Signed or Unsigned Types :: Explain how the type of function arguments affects the code. Compare signed and unsigned types, and explain why the average of two signed numbers needs an extra instruction. [8 marks]

**Function argument types**

@3 sec 3.2.2

**Signed and unsigned types**

@3 sec 3.2.3

## C Looping Structures :: Explain, with C and assembly code, how to write loops with a fixed and with a variable number of iterations efficiently on ARM. What is loop unrolling? [10 marks]

**Loops with a fixed number of iterations**

@3 sec 3.3.1

**Loops with a variable number of iterations**

@3 sec 3.3.2

**Loop unrolling**

@3 from Each iteration costs .. **Two questions when

@drop **Two questions when

Unroll only the loops that are important for the speed of the application. Unrolling makes the code longer, and code that is too long pushes other code out of the cache. If the number of elements is not a multiple of the unrolling, a second short loop handles the elements that are left.

## Register Allocation and Function Calls :: Explain register allocation and the ATPCS register usage. What is the four-register rule? How can the overhead of function calls be reduced? [10 marks]

**Register allocation**

@3 sec 3.4

**Function calls**

@3 sec 3.5

@no 5
@drop :::panel
@drop :::panel

## Pointer Aliasing :: What is pointer aliasing? Explain with an example why it makes code slower, and show how it can be avoided. [8 marks]

@3 sec 3.6

## Portability Issues :: Explain the issues that arise when C code is ported to the ARM architecture. [8 marks]

@3 sec 3.8

# Module 4: Exception and Interrupt Handling, and Firmware

## Exception Handling, Modes and the Vector Table :: What is an exception? With a diagram, explain the ARM processor exceptions and their associated modes. Explain the vector table and the branch instructions used in it. [10 marks]

@4 sec 4.1

**ARM processor exceptions and modes**

@4 sec 4.2

**Vector table**

@4 sec 4.3

## Exception Priorities and Link Register Offsets :: Explain the exception priorities of ARM. What are link register offsets? Explain the three ways of returning from an IRQ handler. [10 marks]

**Exception priorities**

@4 sec 4.4

@no 2

**Link register offsets**

@4 sec 4.5

## Assigning Interrupts, IRQ and FIQ :: Explain how interrupts are assigned. What happens when an IRQ or an FIQ is raised in user mode? Differentiate between IRQ and FIQ. [10 marks]

@4 sec 4.6

**Assigning interrupts**

@4 sec 4.6.1

**IRQ and FIQ exceptions**

@4 sec 4.6.3

## Interrupt Latency and Enabling Interrupts :: What is interrupt latency? Explain the methods to reduce it with a neat diagram. Write the code to enable and disable IRQ and FIQ interrupts. [8 marks]

@4 sec 4.6.2

**Enabling and disabling IRQ and FIQ**

@4 sec 4.6.4

## Interrupt Stack Design :: Explain the basic interrupt stack design and implementation, with the memory layouts and the code to set up the stacks. [10 marks]

@4 sec 4.7

## Firmware and Bootloader :: What are firmware and a bootloader? Explain the firmware execution flow. Explain the ARM Firmware Suite and Red Hat RedBoot. [10 marks]

@4 sec 4.9

**ARM Firmware Suite (AFS)**

@4 sec 4.10

**Red Hat RedBoot**

@4 sec 4.11

@drop | Stage | Features
@drop | Point | ARM Firmware Suite
@drop **Firmware execution flow:**

## Sandstone :: What is Sandstone? Explain its directory layout and its code structure. [10 marks]

@4 sec 4.12

**Directory layout**

@4 sec 4.12.1

**Code structure**

@4 sec 4.12.2

@drop | Feature | Configuration
@drop *Results of step 1:*
@drop *Results of step 2:*
@drop *Results of step 3:*
@drop *Results of step 4:*
@drop *Results of step 5:*

# Module 5: Caches

## Memory Hierarchy and Cache Memory :: What is a cache? Explain the memory hierarchy with a neat diagram. Differentiate between logical and physical caches. [10 marks]

@5 sec 5.1

**Memory hierarchy**

@5 sec 5.2

**Caches and memory management units**

@5 sec 5.2.1

## Cache Architecture and the Cache Controller :: With a neat diagram, explain the basic architecture of a cache memory. Explain the basic operation of a cache controller. [10 marks]

@5 sec 5.3

**Basic architecture of a cache memory**

@5 sec 5.3.1

**Basic operation of a cache controller**

@5 sec 5.3.2

## Cache and Main Memory: Direct Mapping and Thrashing :: Explain the relationship between cache and main memory with a neat diagram. What is thrashing? Explain with an example. [8 marks]

@5 sec 5.3.3

## Set Associativity :: What is set associativity? Explain a 4 KB four-way set associative cache with a neat diagram. What is a content addressable memory (CAM)? [10 marks]

@5 sec 5.3.4

## Write Buffers and Cache Efficiency :: Explain write buffers. How is the efficiency of a cache measured? Explain with numerical examples. [8 marks]

**Write buffers**

@5 sec 5.3.5

**Measuring cache efficiency**

@5 sec 5.3.6

## Cache Policy :: Explain the three cache policies: write policy, replacement policy and allocation policy on a cache miss. [10 marks]

@5 sec 5.4

**1. Write policy: writethrough or writeback**

@5 sec 5.4.1

**2. Cache line replacement policies**

@5 sec 5.4.2

**3. Allocation policy on a cache miss**

@5 sec 5.4.3

@no 7
@no 8
@drop | Core | Write policy

## Coprocessor 15 and Caches :: How is coprocessor 15 used to configure and control caches? Write the code to flush and enable the caches. What are flushing and cleaning a cache? [8 marks]

@5 sec 5.5

**Writing programs that use the cache well**

@5 sec 5.6
@sub fastest (Example 6). => fastest.
