---
code: 1BCS303
subject: Digital Design and Computer Organization
scheme: VTU 2025 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with diagrams, tables and solved problems. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Boolean Algebra, Logic Gates and Minimization

## Binary logic :: Explain binary logic with the AND, OR and NOT operations, their truth tables, symbols and timing diagram. [6 marks]

@1 sec 1.1

**Logic gates**

@1 sec 1.1.1

## Postulates and theorems :: State the postulates and theorems of Boolean algebra. What is the duality principle? [7 marks]

**Postulates**

@1 sec 1.2.1

**Duality**

@1 sec 1.2.2

**Table of postulates and theorems**

@1 sec 1.2.3

## Proofs: DeMorgan and absorption :: Prove the absorption theorem, DeMorgan's theorems and the other theorems of Boolean algebra. [7 marks]

@1 sec 1.2.4

## Boolean functions and complement :: What is a Boolean function? Simplify Boolean functions with the theorems. How is the complement of a function found? [8 marks]

@1 sec 1.3

**Example: simplification**

@1 ex 1

**Complement of a function**

@1 sec 1.3.1

**Example: complement**

@1 ex 2

@no 1

@no 2

## Minterms, maxterms and canonical forms :: Explain minterms, maxterms and the canonical forms. Convert a function into both forms. [7 marks]

@1 sec 1.3.2

**Example**

@1 ex 3

@no 3

## Digital logic gates :: Draw the symbols and write the truth tables of the eight standard gates. [8 marks]

@1 sec 1.4

## Multiple inputs, positive and negative logic :: How are gates extended to multiple inputs? Why are NAND and NOR not associative? Explain positive and negative logic. [7 marks]

@1 sec 1.4.1

**Positive and negative logic**

@1 sec 1.4.2

## Integrated circuits :: What is an integrated circuit? Explain the levels of integration and the digital logic families. [7 marks]

@1 sec 1.5

**Levels of integration**

@1 sec 1.5.1

**Digital logic families**

@1 sec 1.5.2

## Characteristics of logic families :: Define fan-out, fan-in, power dissipation, propagation delay and noise margin. [8 marks]

@1 sec 1.5.3

**Example: fan-out and power**

@1 ex 4

**Example: delay**

@1 ex 5

@no 4

@no 5

## Map method: two and three variables :: Explain the map method for two and three variables, and simplify functions with it. [7 marks]

@1 sec 1.6

**Two-variable and three-variable maps**

@1 sec 1.6.1

@drop :::fig Maps of Example

**Example**

@1 ex 6

@1 fig Maps of Example 6

@sub Maps of Example 6 => Maps of the two functions

@no 6

## Four-variable map :: Explain the four-variable map and simplify functions with it. [8 marks]

@1 sec 1.6.2

@drop :::fig Maps of Example

**Example**

@1 ex 7

@1 fig Maps of Example 7

@sub Maps of Example 7 => Maps of the functions

@no 7

## Prime implicants :: Define prime implicant and essential prime implicant. Simplify a function with their help. [8 marks]

@1 sec 1.6.3

@drop :::fig Map of Example

**Example**

@1 ex 8

@1 fig Map of Example 8

@sub Map of Example 8 with => Map with

@no 8

## Product-of-sums simplification :: Explain product-of-sums simplification. Simplify a function in both the SOP and the POS form, and draw the circuits. [9 marks]

@1 from The maps so far gave F .. 4. Take the complement

**Example**

@1 ex 9

@1 fig Maps of Example 9

**Circuits for a product of sums**

A POS expression is built with **OR gates followed by one AND gate**. If all the gates are changed to **NOR**, the function stays the same.

@1 fig F = (A + B)

**A function given by its maxterms**

@1 ex 11

@sub Maps of Example 9: grouping => Maps: grouping

## Don't-care conditions :: What are don't-care conditions? Simplify functions that have don't-cares. [8 marks]

@1 sec 1.8

@drop :::fig Maps of Examples

**Example 1: a BCD function**

@1 ex 12

**Example 2: some Xs used and some not**

@1 ex 13

@1 fig Maps of Examples 12

@sub Maps of Examples 12 and 13 => Maps of the two examples

@sub Example 12: F => Example 1: F

@sub Example 13: F => Example 2: F

@no 12

@no 13

## Universal gates :: Show that NAND and NOR are universal gates. [7 marks]

@1 sec 1.9

@1 sec 1.9.1

## NAND implementation :: Explain the two-level and the multilevel implementation with NAND gates, with an example. [8 marks]

@1 sec 1.9.2

@drop :::fig NAND circuit

**Example**

@1 ex 14

@1 fig NAND circuit of

**Multilevel circuits**

@1 sec 1.9.3

@drop :::fig Multilevel NAND

@sub (the same squares as in Example 6) => 

@sub NAND circuit of Example 14 => NAND circuit of the example

@no 14

@no 15

## NOR implementation :: Explain the implementation of a function with NOR gates only, with an example. [6 marks]

@1 sec 1.9.4

@drop :::fig NOR circuit

**Example**

@1 ex 16

@1 fig NOR circuit of

@sub NOR circuit of Example 16 => NOR circuit of the example

@no 16

@drop :::note Common mistakes

# Module 2: Combinational and Sequential Logic

## Analysis of combinational circuits :: Explain the analysis procedure of a combinational circuit. Find the functions and the truth table of the given circuit. [8 marks]

@2 sec 2.2

@drop :::fig Circuit

**Example**

@2 ex 1

@2 fig Circuit to be analysed

@no 1

@no 2

## Analysis: a circuit of NAND gates :: A circuit has nine NAND gates. Find its outputs and say what it does. [6 marks]

@2 ex 2 skip 1

@2 fig Circuit with nine

## Design procedure: BCD to excess-3 :: Explain the design procedure. Design a BCD to excess-3 code converter. [9 marks]

@2 sec 2.3

@drop :::fig Maps of the BCD

**BCD to excess-3 code converter**

@2 ex 3

@2 fig Maps of the BCD

@no 3

## Half adder and full adder :: Design a half adder and a full adder. Make a full adder from two half adders. [8 marks]

**Half adder**

@2 sec 2.4.1

**Full adder**

@2 sec 2.4.2

## Ripple-carry adder :: Explain the 4-bit ripple-carry adder with an example. [6 marks]

@2 sec 2.4.3

**Example**

@2 ex 4

@no 4

## Carry lookahead :: Explain carry propagation and the carry lookahead generator. [8 marks]

@2 sec 2.4.4

## Adder-subtractor and overflow :: Explain the 4-bit adder-subtractor with a neat diagram. How is overflow detected? [8 marks]

@2 sec 2.4.5

**Overflow**

@2 sec 2.4.6

**Example**

@2 ex 5

@no 5

## BCD adder :: Explain the BCD adder with a block diagram. [7 marks]

@2 sec 2.4.7

**Example**

@2 ex 6

@no 6

## Decoders :: What is a decoder? Explain the 3-to-8-line decoder and the decoder with an enable input. [8 marks]

@2 sec 2.5

**Decoder with enable input**

@2 sec 2.5.1

## Full adder with a decoder :: How is a Boolean function implemented with a decoder? Implement a full adder. [6 marks]

@2 sec 2.5.2

@drop :::fig Full adder with

**Full adder**

@2 ex 7

@2 fig Full adder with

@no 7

## Encoders and priority encoder :: Explain the octal-to-binary encoder. Design a 4-input priority encoder. [8 marks]

@2 sec 2.6

**Priority encoder**

@2 sec 2.6.1

## Multiplexers :: What is a multiplexer? Explain the 2-to-1 and the 4-to-1 multiplexer with logic diagrams. [7 marks]

@2 sec 2.7

**Three-state gates**

@2 sec 2.7.2

## Boolean functions with a multiplexer :: Explain how a Boolean function is implemented with a multiplexer, with a 4-to-1 and an 8-to-1 example. [8 marks]

@2 sec 2.7.1

@drop :::fig Functions of Examples

**Three variables, 4-to-1 multiplexer**

@2 ex 8

**Four variables, 8-to-1 multiplexer**

@2 ex 9

@2 fig Functions of Examples

@sub Functions of Examples 8 and 9 => The two functions

@no 8

@no 9

## Sequential circuits :: What is a sequential circuit? Differentiate between combinational and sequential circuits. [6 marks]

@2 sec 2.1

@drop :::fig Block diagram of a comb

**Sequential circuits**

@2 sec 2.8

## SR latch :: Explain the SR latch with NOR gates and with NAND gates, and the SR latch with a control input. [8 marks]

@2 sec 2.9

**SR latch**

@2 sec 2.9.1

**SR latch with control input**

@2 sec 2.9.2

## D latch :: Explain the D latch. Why is it called a transparent latch? [5 marks]

@2 sec 2.9.3

## D flip-flop: master-slave and edge-triggered :: Explain the master-slave D flip-flop and the edge-triggered D flip-flop. How do they differ from a latch? [10 marks]

@2 sec 2.10

**Master-slave D flip-flop**

@2 sec 2.10.1

@drop :::fig Outputs of a D latch

**Edge-triggered D flip-flop with three latches**

@2 sec 2.10.2

@no 10

## JK and T flip-flops :: Explain the JK and T flip-flops. Write the characteristic tables and equations of all the flip-flops. [9 marks]

@2 sec 2.10.3

**Characteristic tables and equations**

@2 sec 2.10.4

**Example**

@2 ex 11

**Direct inputs**

@2 sec 2.10.5

@no 11

@drop :::note Common mistakes

# Module 3: Structure of Computers and Machine Instructions

## Functional units :: Explain the functional units of a computer with a neat diagram. [8 marks]

@3 sec 3.1

**Input unit**

@3 sec 3.1.1

**Memory unit**

@3 sec 3.1.2

**Arithmetic and logic unit**

@3 sec 3.1.3

**Output unit**

@3 sec 3.1.4

**Control unit**

@3 sec 3.1.5

## Basic operational concepts :: Explain the connections between the processor and the memory. Give the steps that execute an instruction. [9 marks]

@3 sec 3.2

**Connections between the processor and the memory**

@3 sec 3.2.1

**Operating steps**

@3 sec 3.2.2

**Interrupts**

@3 sec 3.2.3

@no 1

## Bus structures :: Explain the single-bus structure. Why are buffer registers used? [5 marks]

@3 sec 3.3

## Processor clock and performance equation :: Explain the processor clock and derive the basic performance equation. Solve a problem with it. [8 marks]

@3 sec 3.4

**Processor clock**

@3 sec 3.4.1

**Basic performance equation**

@3 sec 3.4.2

**Example**

@3 ex 2

**Example: two designs**

@3 ex 3

@no 2

@no 3

## Clock rate, pipelining and compiler :: How can the performance of a processor be improved? Explain the clock rate, pipelining, superscalar operation and the compiler. [7 marks]

**Clock rate**

@3 sec 3.4.4

**Pipelining and superscalar operation**

@3 sec 3.4.3

**Compiler**

@3 sec 3.4.6

## CISC and RISC :: Differentiate between CISC and RISC instruction sets. [7 marks]

@3 sec 3.4.5

**Example**

@3 ex 4

@no 4

## Performance measurement :: Explain performance measurement and the SPEC rating, with a problem. [6 marks]

@3 sec 3.4.7

**Example**

@3 ex 5

@no 5

## Byte addressability and byte order :: Explain byte addressability, the big-endian and little-endian assignments and word alignment. [8 marks]

@3 sec 3.5

**Byte addressability**

@3 sec 3.5.1

**Big-endian and little-endian**

@3 sec 3.5.2

**Example**

@3 ex 6

**Word alignment**

@3 sec 3.5.3

@no 6

## Memory operations and notations :: Explain the memory operations, the register transfer notation and the assembly language notation. [6 marks]

@3 sec 3.6

**Register transfer notation**

@3 sec 3.7.1

**Assembly language notation**

@3 sec 3.7.2

## Basic instruction types :: Explain three-address, two-address, one-address and zero-address instructions with examples. [8 marks]

@3 sec 3.7.3

**Example**

@3 ex 7

@no 7

## Straight-line sequencing and branching :: Explain instruction execution, straight-line sequencing and branching with a program that adds n numbers. [9 marks]

@3 sec 3.7.4

**Branching**

@3 sec 3.7.5

## Condition codes :: What are condition codes? Explain the flags N, Z, V and C with an example. [5 marks]

@3 sec 3.7.6

**Example**

@3 ex 8

@no 8

## Addressing modes :: What is an addressing mode? List the addressing modes, and explain the register, absolute, immediate and indirect modes. [9 marks]

@3 sec 3.8

**Variables and constants**

@3 sec 3.8.1

**Indirection and pointers**

@3 sec 3.8.2

## Index, relative and auto modes :: Explain the index, relative, autoincrement and autodecrement addressing modes with examples. [9 marks]

**Index mode**

@3 sec 3.8.3

**Relative mode**

@3 sec 3.8.4

**Example: branch offset**

@3 ex 10

**Autoincrement and autodecrement**

@3 sec 3.8.5

@drop :::fig Where the operand

@no 9

@no 10

@no 11

@no 12

@drop :::note Common mistakes

## Effective address: solved problem :: Find the effective address of the operand in each of the given instructions. [6 marks]

@3 ex 11

@3 fig Where the operand

# Module 4: Input/Output and the Memory System

## Accessing I/O devices :: Explain the I/O interface for an input device. Differentiate between memory-mapped I/O and I/O-mapped I/O. [8 marks]

@4 sec 4.1

**Memory-mapped and I/O-mapped I/O**

@4 sec 4.1.1

**I/O interface**

@4 sec 4.1.2

## Program-controlled I/O :: Explain program-controlled I/O with a program that reads a line and displays it. [7 marks]

@4 sec 4.1.3

## Interrupts :: What is an interrupt? Explain the transfer of control and the interrupt hardware. [8 marks]

@4 sec 4.2

**Interrupt hardware**

@4 sec 4.2.1

## Enabling and disabling interrupts :: Explain the methods of enabling and disabling interrupts, and the sequence of events. [6 marks]

@4 sec 4.2.2

## Handling multiple devices :: Explain polling, vectored interrupts, interrupt nesting and the daisy chain. [10 marks]

@4 all 4.2.3

@no 1

@no 2

@drop :::fig Interrupt nesting in Example

## Direct memory access :: What is DMA? Explain the registers and the use of DMA controllers. What is cycle stealing? [9 marks]

@4 sec 4.3

**Registers**

@4 sec 4.3.1

**DMA controllers in a computer system**

@4 sec 4.3.2

**Cycle stealing and burst mode**

@4 sec 4.3.3

@no 3

## Bus arbitration :: What is bus arbitration? Explain centralized and distributed arbitration. [9 marks]

@4 sec 4.4

**Centralized arbitration**

@4 sec 4.4.1

**Distributed arbitration**

@4 sec 4.4.2

**Example**

@4 ex 4

@no 4

## Synchronous bus :: Explain the synchronous bus with the timing diagram of an input transfer. How are transfers over several clock cycles done? [9 marks]

@4 sec 4.5

**Synchronous bus**

@4 sec 4.5.1

**Several clock cycles**

@4 sec 4.5.2

## Asynchronous bus :: Explain the handshake on an asynchronous bus. Compare it with the synchronous bus. [9 marks]

@4 sec 4.5.3

**Comparison**

@4 sec 4.5.4

**Example: shortest cycle of a synchronous bus**

@4 ex 5

@no 5

@no 6

## Basic concepts of the memory system :: Explain the connection of the memory to the processor. Define memory access time and memory cycle time. [6 marks]

@4 sec 4.6

## Internal organization of memory chips :: Explain the internal organization of a memory chip with 16 words of 8 bits and of a 1K × 1 chip. [8 marks]

@4 sec 4.7.1

## Static RAM :: Explain the static RAM cell and the CMOS memory cell. How are they read and written? [8 marks]

@4 sec 4.7.2

## Dynamic RAM :: Explain the dynamic RAM cell and the internal organization of a 2M × 8 dynamic memory chip. What is fast page mode? [9 marks]

@4 sec 4.7.3

## Synchronous DRAM :: Explain synchronous DRAM, latency, bandwidth and DDR SDRAM. [9 marks]

@4 sec 4.7.4

**Example**

@4 ex 7

@no 7

@no 8

## Larger memories and memory controller :: How are larger memories built from chips? Explain the memory controller. Compare SRAM and DRAM. [9 marks]

@4 sec 4.7.5

**Example**

@4 ex 9

**Memory controller**

@4 sec 4.7.6

@no 9

## Read-only memories :: Explain the ROM cell and the types of read-only memories. [7 marks]

@4 sec 4.8

## Memory hierarchy :: Explain the memory hierarchy in terms of speed, size and cost. [6 marks]

@4 sec 4.9

## Cache memory :: Explain locality of reference, and the read and write operations of a cache. [7 marks]

@4 sec 4.10

**Read and write operations**

@4 sec 4.10.1

**Example**

@4 ex 10

@no 10

## Cache mapping functions :: Explain direct, associative and set-associative mapping with diagrams. [10 marks]

@4 all 4.10.2

@drop :::note Common mistakes

@no 11

@no 12

@no 13

## Cache mapping: solved problems :: Solve the given problems on the address fields and the mapping of a cache. [7 marks]

The cache has 128 blocks of 16 words. The memory addresses have 16 bits, so the memory has 4096 blocks.

**Problem 1**

@4 ex 11

**Problem 2**

@4 ex 12

**Problem 3**

@4 ex 13

@sub In the cache above, => In this cache,

# Module 5: Basic Processing Unit and Pipelining

## Single-bus organization :: Explain the single-bus organization of the datapath inside a processor with a neat diagram. [9 marks]

@5 sec 5.1

**Organization of the datapath**

@5 sec 5.1.1

## Register transfers :: Explain register transfers with input and output gating. Draw the gating for one bit of a register. [7 marks]

@5 sec 5.1.2

**Example**

@5 ex 1

@no 1

## Arithmetic or logic operation :: Explain how an arithmetic operation is performed. Write the control sequence for R3 ← [R1] + [R2]. [6 marks]

@5 sec 5.1.3

**Example**

@5 ex 2

@no 2

## Fetching a word from memory :: Explain fetching a word from memory with the timing diagram of Move (R1), R2. [8 marks]

@5 sec 5.1.4

## Storing a word in memory :: Explain how a word is stored in memory, with the control steps. [4 marks]

@5 sec 5.1.5

## Execution of a complete instruction :: Write and explain the control sequence for Add (R3), R1. [9 marks]

@5 sec 5.2

@no 3

@no 4

## Control sequences of other instructions :: Write the control steps for Add R1, R2, for Move (R3), R2 and for Move R1, (R3). [6 marks]

@5 ex 4

## Branch instructions :: Write and explain the control sequences of an unconditional and a conditional branch. [7 marks]

@5 sec 5.2.1

**Example**

@5 ex 5

@no 5

@no 6

## Multiple-bus organization :: Explain the three-bus organization of the datapath. Write the control sequence for Add R4, R5, R6. [9 marks]

@5 sec 5.3

**Comparison with the single bus**

@5 ex 7

@no 7

## Hardwired control :: Explain hardwired control with block diagrams. How are the signals Zin and End generated? [10 marks]

@5 sec 5.4

@no 8

## Logic for control signals :: Write the logic functions for PCin, Yin, MARin and Zout. [6 marks]

@5 ex 8

## A complete processor :: Draw the block diagram of a complete processor and explain it. [5 marks]

@5 sec 5.4.1

## Pipelining: basic concepts :: What is pipelining? Explain the two-stage pipeline with the hardware organization. [7 marks]

@5 sec 5.5

**Two-stage pipeline**

@5 sec 5.5.1

## Four-stage pipeline :: Explain the four-stage instruction pipeline. What do the buffers hold? [8 marks]

@5 sec 5.5.2

**Example: speed-up**

@5 ex 9

@no 9

## Role of cache memory :: Explain the role of cache memory in pipelining. [5 marks]

@5 sec 5.6

**Example**

@5 ex 10

@no 10

## Data hazard :: What is a hazard? Explain the data hazard with a diagram. [6 marks]

@5 sec 5.7

**Data hazard**

@5 sec 5.7.1

## Instruction and structural hazards :: Explain instruction hazards and structural hazards with diagrams. [8 marks]

**Instruction (control) hazard**

@5 sec 5.7.2

**Structural hazard**

@5 sec 5.7.3

## Pipeline performance: solved problems :: Explain the points to remember about pipeline performance, and solve problems with stalls. [6 marks]

@5 sec 5.7.4

**Problem 1**

@5 ex 11

**Problem 2**

@5 ex 12

@no 11

@no 12

@drop :::note Common mistakes
