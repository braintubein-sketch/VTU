---
code: BCS302
subject: Digital Design and Computer Organization
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with truth tables, maps, diagrams, Verilog programs and solved problems. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so revise the complete notes too.
---

# Module 1: Introduction to Digital Design

## Boolean Postulates and Theorems :: State the postulates and theorems of Boolean algebra with the duality principle. Prove any three theorems including DeMorgan's theorem. [10 marks]

@1 sec 1.2.1

**Duality principle**

@1 sec 1.2.2

**Postulates and theorems**

@1 sec 1.2.3

**Proofs**

@1 sec 1.2.4

## Simplification, Complement and Canonical Forms :: Explain Boolean functions with simplification. Find the complement of a function. Explain minterms, maxterms and the canonical forms. [10 marks]

@1 sec 1.3.1

**Minterms, maxterms and canonical forms**

@1 sec 1.3.2

@1 ex 1

## Digital Logic Gates :: Draw the symbols and write the truth tables of the logic gates. Explain positive and negative logic. [8 marks]

@1 sec 1.4

**Positive and negative logic**

@1 sec 1.4.2

## Four-Variable Map and Prime Implicants :: Explain the four-variable map. Define prime implicant and essential prime implicant. Simplify a function with their help. [10 marks]

@1 sec 1.5.2

**Prime implicants and essential prime implicants**

@1 sec 1.5.3

@no 5

## Product of Sums and Don't-Care Conditions :: Simplify a function in the sum-of-products and product-of-sums form. Explain don't-care conditions with an example. [10 marks]

@1 sec 1.5.4

**Don't-care conditions**

@1 sec 1.6

@no 9

## NAND and NOR Implementation :: Show that NAND and NOR are universal gates. Implement a function with NAND gates only and with NOR gates only. [10 marks]

@1 sec 1.7.1

**Two-level NAND circuits**

@1 sec 1.7.2

**NOR implementation**

@1 sec 1.7.4

@sub (the same squares as in Example 4) =>

## Verilog HDL: Model, Delay and Test Bench :: What is an HDL? Write the Verilog model of a simple circuit, with gate delays and a test bench. [10 marks]

@1 sec 1.8

**Verilog model of a simple circuit**

@1 sec 1.8.1

**Gate delays**

@1 sec 1.8.2

**Test bench**

@1 sec 1.8.3

@no 13

# Module 2: Combinational Logic and Sequential Logic

## Design Procedure: BCD to Excess-3 :: Explain the design procedure of a combinational circuit. Design a BCD to excess-3 code converter. [10 marks]

@2 sec 2.2

## Half Adder, Full Adder and Ripple-Carry Adder :: Design a half adder and a full adder. Explain the 4-bit ripple-carry adder. [10 marks]

@2 sec 2.3.1

**Full adder**

@2 sec 2.3.2

**Four-bit ripple-carry adder**

@2 sec 2.3.3

## Carry Lookahead Adder and Adder-Subtractor :: Explain carry propagation and the carry lookahead generator. Explain the 4-bit adder-subtractor with overflow. [10 marks]

@2 sec 2.3.4

**Binary subtractor and adder-subtractor**

@2 sec 2.3.5

**Overflow**

@2 sec 2.3.6

## Decoders :: What is a decoder? Explain the 3-to-8 line decoder and a decoder with enable input. Implement a full adder with a decoder. [10 marks]

@2 sec 2.4

**Decoder with enable input**

@2 sec 2.4.1

**Combinational logic with a decoder**

@2 sec 2.4.2

## Priority Encoder and Multiplexers :: Explain the encoder and the 4-input priority encoder. Explain the 4-to-1 multiplexer and implement a Boolean function with it. [10 marks]

@2 sec 2.5.1

**Multiplexers**

@2 sec 2.6

**Boolean functions with a multiplexer**

@2 sec 2.6.1

@no 7

## Latches :: Explain the SR latch, the SR latch with control input and the D latch with logic diagrams and function tables. [10 marks]

@2 sec 2.9.1

**SR latch with control input**

@2 sec 2.9.2

**D latch**

@2 sec 2.9.3

## Flip-Flops and Characteristic Equations :: Explain the master-slave D flip-flop, the JK and the T flip-flop. Write the characteristic tables and equations. [10 marks]

@2 sec 2.10.1

**JK and T flip-flops**

@2 sec 2.10.3

**Characteristic tables and equations**

@2 sec 2.10.4

@no 8

@no 9

# Module 3: Basic Structure of Computers, Machine Instructions and Programs

## Functional Units of a Computer :: Explain the functional units of a computer with a neat diagram. [10 marks]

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

## Basic Operational Concepts :: Explain the connections between the processor and the memory with a neat diagram. Give the operating steps of an instruction. [10 marks]

@3 sec 3.2

**Connections between the processor and the memory**

@3 sec 3.2.1

**Typical operating steps**

@3 sec 3.2.2

## Performance and the Basic Performance Equation :: Derive the basic performance equation. Explain how to improve the performance. Explain SPEC rating with a problem. [10 marks]

@3 sec 3.4.1

**Basic performance equation**

@3 sec 3.4.2

**Clock rate**

@3 sec 3.4.4

**Performance measurement**

@3 sec 3.4.7

@no 3

## Memory Addresses and Byte Order :: Explain byte addressability, big-endian and little-endian assignment and word alignment with an example. [8 marks]

@3 sec 3.5

**Byte addressability**

@3 sec 3.5.1

**Big-endian and little-endian assignment**

@3 sec 3.5.2

**Word alignment**

@3 sec 3.5.3

## Basic Instruction Types and Condition Codes :: Explain three-, two-, one- and zero-address instructions with C = A + B. Explain the condition codes. [10 marks]

@3 sec 3.7.3

**Condition codes**

@3 sec 3.7.6

## Straight-Line Sequencing and Branching :: Explain instruction execution, straight-line sequencing and branching with a program that adds n numbers. [10 marks]

@3 sec 3.7.4

**Branching**

@3 sec 3.7.5

## Addressing Modes :: What is an addressing mode? Explain the addressing modes with examples. [10 marks]

@3 sec 3.8

**Variables and constants**

@3 sec 3.8.1

**Indirection and pointers**

@3 sec 3.8.2

**Relative addressing**

@3 sec 3.8.4

**Autoincrement and autodecrement**

@3 sec 3.8.5

@no 11

# Module 4: Input/Output Organization and Cache Memories

## Accessing I/O Devices :: Explain memory-mapped I/O, the I/O interface and program-controlled I/O with a program. [10 marks]

@4 sec 4.1

**Memory-mapped I/O and I/O-mapped I/O**

@4 sec 4.1.1

**I/O interface**

@4 sec 4.1.2

**Program-controlled I/O**

@4 sec 4.1.3

## Interrupts and Interrupt Hardware :: What is an interrupt? Explain the interrupt hardware. How are interrupts enabled and disabled? [10 marks]

@4 sec 4.2

**Interrupt hardware**

@4 sec 4.2.1

**Enabling and disabling interrupts**

@4 sec 4.2.2

## Handling Multiple Devices :: Explain vectored interrupts, interrupt nesting and simultaneous requests (daisy chain). [10 marks]

@4 all 4.2.3

@no 2

## Direct Memory Access :: What is DMA? Explain the registers and the use of DMA controllers in a computer system. [10 marks]

@4 sec 4.3

**Registers of a DMA controller**

@4 sec 4.3.1

**DMA controllers in a computer system**

@4 sec 4.3.2

**Cycle stealing and burst mode**

@4 sec 4.3.3

@no 3

## Bus Arbitration :: Explain centralized and distributed bus arbitration with diagrams. [10 marks]

@4 sec 4.4

**Centralized arbitration**

@4 sec 4.4.1

**Distributed arbitration**

@4 sec 4.4.2

## Memory Hierarchy and Cache :: Explain the memory hierarchy with speed, size and cost. Explain locality of reference and the read and write operations of a cache. [8 marks]

@4 sec 4.5

**Cache memories**

@4 sec 4.6

**Read and write operations**

@4 sec 4.6.1

@no 5

## Cache Mapping Functions :: Explain direct, associative and set-associative mapping with diagrams. [10 marks]

@4 all 4.6.2

@no 7

@no 8

# Module 5: Basic Processing Unit and Pipelining

## Single-Bus Organization of the Datapath :: Explain the single-bus organization of the datapath inside a processor with a neat diagram. [10 marks]

@5 sec 5.1

**Single-bus organization**

@5 sec 5.1.1

## Register Transfers and ALU Operation :: Explain register transfers with input and output gating. Write the control sequence for an arithmetic operation. [10 marks]

@5 sec 5.1.2

**Performing an arithmetic or logic operation**

@5 sec 5.1.3

@no 2

## Fetching and Storing a Word :: Explain how a word is fetched from memory and stored in memory with the control steps and the timing diagram. [10 marks]

@5 sec 5.1.4

**Storing a word in memory**

@5 sec 5.1.5

## Execution of a Complete Instruction :: Write the control sequence for the execution of the instruction Add (R3), R1 and explain each step. [10 marks]

@5 sec 5.2

@no 4

## Branch Instructions :: Write and explain the control sequence for unconditional and conditional branch instructions. [8 marks]

@5 sec 5.2.1

## Pipelining and the Role of Cache :: Explain the two-stage and the four-stage instruction pipeline. What is the role of the cache memory? [10 marks]

@5 sec 5.3

**Two-stage pipeline**

@5 sec 5.3.1

**Four-stage pipeline**

@5 sec 5.3.2

**Role of cache memory**

@5 sec 5.4

@no 7

@no 8

## Pipeline Hazards :: What is a pipeline hazard? Explain data, instruction and structural hazards. [10 marks]

@5 sec 5.5.1

**Instruction (control) hazard**

@5 sec 5.5.2

**Structural hazard**

@5 sec 5.5.3
