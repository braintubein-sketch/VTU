---
code: BEC302
subject: Digital System Design using Verilog
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with truth tables, maps, circuit diagrams, Verilog programs and solved problems. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so revise the complete notes too.
---

# Module 1: Principles of Combinational Logic

## Combinational Logic and Boolean Laws :: Define combinational logic. Compare combinational and sequential circuits. Write the laws of Boolean algebra. [8 marks]

@1 sec 1.1

**Logic gates and the laws of Boolean algebra**

@1 sec 1.1.1

## Canonical Forms :: Define minterm, maxterm, canonical SOP and canonical POS. Convert a SOP and a POS expression into canonical form. [10 marks]

@1 sec 1.2

## Switching Equations from Truth Tables :: Explain how switching equations are generated from truth tables. Write the equations of a majority circuit and a prime number detector. [8 marks]

@1 sec 1.3

@no 4

@no 6

@sub Simplified (section 1.4): => Simplified:

## Karnaugh Map Simplification :: Explain the rules of the Karnaugh map. Define implicant, prime implicant and essential prime implicant. Simplify a three-variable and a four-variable function. [10 marks]

@1 sec 1.4

@sub Maps of Example 7 (left) and Example 8 (right) => Maps of the three-variable example (left) and the four-variable example (right)

## POS Form and Don't-Care Terms :: Simplify maxterm equations with a K-map. Explain don't-care terms and simplify functions with them. [10 marks]

@1 sec 1.4.1

**Don't-care terms**

@1 sec 1.4.2

@drop This is the same function as in Example 8

@sub Maps of Example 10 (left) and Example 11 (right) => Maps of the two don't-care examples

## Quine-McCluskey Method :: Explain the steps of the Quine-McCluskey method. Simplify a four-variable function with it and find the essential prime implicants. [10 marks]

@1 sec 1.5

## Quine-McCluskey with Don't-Care Terms :: Simplify a function with don't-care terms with the Quine-McCluskey method. Compare it with the K-map method. [10 marks]

@1 sec 1.5.1

**Comparison of the two methods**

@1 sec 1.5.2

@sub Check of Example 13 with a K-map => Check with a K-map

# Module 2: MSI Components and Programmable Logic Devices

## Half Adder, Full Adder and Parallel Adder :: Design a half adder and a full adder. Explain the 4-bit parallel (ripple-carry) adder. [10 marks]

@2 sec 2.1.1

**Full adder**

@2 sec 2.1.2

**Parallel (ripple-carry) adder**

@2 sec 2.1.3

## Carry Lookahead Adder :: What is the carry propagation delay? Explain the carry lookahead adder with its equations and diagram. [10 marks]

@2 sec 2.1.4

## Subtractors and Adder-Subtractor :: Design a half subtractor and a full subtractor. Explain the 4-bit adder-subtractor. [10 marks]

@2 sec 2.2.1

**Full subtractor**

@2 sec 2.2.2

**Adder-subtractor**

@2 sec 2.2.3

## Magnitude Comparators :: Design a one-bit and a two-bit magnitude comparator. Explain how comparators are cascaded. [10 marks]

@2 sec 2.3

**One-bit comparator**

@2 sec 2.3.1

**Two-bit comparator**

@2 sec 2.3.2

**Four-bit comparator and cascading**

@2 sec 2.3.3

## Decoders and Logic Design with Decoders :: Explain the 3-to-8 decoder and the decoder with enable input. Realize a full adder with a decoder. [10 marks]

@2 sec 2.4

**Decoder with enable input**

@2 sec 2.4.1

**Logic design with a decoder**

@2 sec 2.4.2

## Priority Encoder and Multiplexers :: Design a 4-input priority encoder. Explain the multiplexer and realize Boolean functions with it. [10 marks]

@2 sec 2.5.1

**Multiplexers**

@2 sec 2.6

**Logic design with a multiplexer**

@2 sec 2.6.2

@sub Functions of Examples 7 and 8 made with multiplexers => Functions of the two examples made with multiplexers

## Programmable Logic Devices: PROM, PLA and PAL :: Explain the structure of PLDs. Compare PROM, PLA and PAL and realize three functions with each of them. [10 marks]

@2 sec 2.7

**PROM**

@2 sec 2.7.1

**PLA**

@2 sec 2.7.2

**PAL**

@2 sec 2.7.3

@no 10

# Module 3: Flip-Flops and their Applications

## Master-Slave SR Flip-Flop :: Explain the master-slave SR flip-flop with logic diagram, function table and timing diagram. [10 marks]

@3 sec 3.2

**Master-slave SR flip-flop**

@3 sec 3.2.1

## Master-Slave JK Flip-Flop :: Explain the master-slave JK flip-flop. What are the race-around condition and 0s and 1s catching? [10 marks]

@3 sec 3.2.2

## Characteristic Equations and Excitation Tables :: Derive the characteristic equations of the SR, JK, D and T flip-flops. Write their excitation tables. [8 marks]

**D and T flip-flops**

@3 sec 3.2.3

**Characteristic equations**

@3 sec 3.3

## Registers and Universal Shift Register :: Explain the types of registers. Explain the serial-in shift register, parallel loading and the universal shift register. [10 marks]

@3 sec 3.4

**Serial-in shift register**

@3 sec 3.4.1

**Parallel loading**

@3 sec 3.4.2

**Universal shift register**

@3 sec 3.4.3

## Binary Ripple Counter and Synchronous Counter :: Explain a 4-bit binary ripple counter with timing diagram and a 4-bit synchronous counter. Compare them. [10 marks]

@3 sec 3.5

**Synchronous binary counters**

@3 sec 3.6

@no 5

## Ring Counter and Johnson Counter :: Explain the ring counter and the Johnson counter with logic diagrams and state tables. [8 marks]

@3 sec 3.7.1

**Johnson (twisted-ring) counter**

@3 sec 3.7.2

## Design of a Synchronous Mod-6 Counter :: Design a synchronous mod-6 counter with clocked T, JK, D and SR flip-flops. [10 marks]

@3 sec 3.8

**Design with T flip-flops**

@3 sec 3.8.1

**Design with JK flip-flops**

@3 sec 3.8.2

**Design with D flip-flops**

@3 sec 3.8.3

**Design with SR flip-flops**

@3 sec 3.8.4

@no 9

# Module 4: Introduction to Verilog and Data Flow Description

## HDL and Structure of a Verilog Module :: What is an HDL? Compare Verilog and VHDL. Explain the structure of a Verilog module with an example. [10 marks]

@4 sec 4.1

**Structure of a Verilog module**

@4 sec 4.2

## Data Types of Verilog :: Explain the data types of Verilog with examples. Compare nets and registers. [8 marks]

@4 sec 4.3

**Nets**

@4 sec 4.3.1

**Registers**

@4 sec 4.3.2

**Vectors, arrays and other types**

@4 sec 4.3.3

## Operators of Verilog :: Explain the operators of Verilog with examples. [10 marks]

@4 sec 4.4

## Styles of Description :: Explain the styles of description in Verilog with a half adder as an example. [10 marks]

@4 sec 4.5

## Structure of Data Flow Description :: Write the highlights of data flow description. Explain signal assignment, constant declaration and delay. [10 marks]

@4 sec 4.6

**Signal declaration and signal assignment**

@4 sec 4.7.1

**Constant declaration**

@4 sec 4.7.2

**Assigning a delay**

@4 sec 4.7.3

**Vectors**

@4 sec 4.7.4

## Data Flow Programs: Multiplexer and Multiplier :: Write data flow descriptions of a 2 × 1 multiplexer with active-low enable and of a 2 × 2 multiplier. [10 marks]

@4 sec 4.8.1

**Two-bit multiplier**

@4 sec 4.8.4

## Data Flow Programs: Adders, Comparator and Code Converters :: Write data flow descriptions of a full adder, a carry lookahead adder, a 2-bit comparator and Gray code converters. [10 marks]

@4 sec 4.8.2

**Carry lookahead adder**

@4 sec 4.8.3

**Two-bit magnitude comparator**

@4 sec 4.8.5

**Code converters**

@4 sec 4.8.8

# Module 5: Behavioral and Structural Description

## Structure of Behavioral Description :: Write the highlights of behavioral description. Explain its structure. Compare blocking and non-blocking assignments. [10 marks]

@5 sec 5.1

**Structure of behavioral description**

@5 sec 5.2

**Assignment statements**

@5 sec 5.3

## Sequential Statements: if and case :: Explain the if, else-if and case statements with syntax and examples. What are casex and casez? [10 marks]

@5 sec 5.4.1

**The case statement**

@5 sec 5.4.2

## Loop Statements :: Explain the loop statements for, while, repeat and forever with examples. [8 marks]

@5 sec 5.5

## Multiplexers 2:1, 4:1 and 8:1 :: Write behavioral descriptions of 2:1, 4:1 and 8:1 multiplexers. [10 marks]

@5 sec 5.6

**Two-to-one multiplexer**

@5 sec 5.6.1

**Four-to-one multiplexer**

@5 sec 5.6.2

**Eight-to-one multiplexer**

@5 sec 5.6.3

## Flip-Flops, Counters and ALU :: Write behavioral programs for D, T, JK and SR flip-flops, an up/down counter, a BCD counter and a 4-bit ALU. [10 marks]

@5 sec 5.7.3

**Counters**

@5 sec 5.7.4

**Four-bit ALU**

@5 sec 5.7.2

## Structure of Structural Description :: Write the highlights of structural description. Explain its organization, the built-in gates and the connection of ports. [10 marks]

@5 sec 5.8

**Organization of structural description**

@5 sec 5.9

**Small circuits**

@5 sec 5.9.1

@sub  (logic diagram in Module 4) =>

## Structural Description of a Ripple Carry Adder :: Write a structural description of a 4-bit ripple carry adder with half adders and full adders. Compare the styles of description. [10 marks]

@5 sec 5.10

**Comparison of the styles**

@5 sec 5.10.2
