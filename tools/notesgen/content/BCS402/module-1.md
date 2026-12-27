---
code: BCS402
subject: Microcontrollers
scheme: VTU 2022 Scheme
module: 1
title: ARM Embedded Systems and ARM Processor Fundamentals
syllabus: ARM Embedded Systems: The RISC design philosophy, The ARM Design Philosophy, Embedded System Hardware, Embedded System Software. ARM Processor Fundamentals: Registers, Current Program Status Register, Pipeline, Exceptions, Interrupts, and the Vector Table, Core Extensions. (Text: Sloss, Symes and Wright, ARM System Developer's Guide: Chapter 1 - 1.1 to 1.4, Chapter 2 - 2.1 to 2.5)
---

# 1.1 Introduction: Microcontroller and ARM

A **microprocessor** is only a CPU on a chip: memory and I/O must be added outside. A **microcontroller** has the CPU, memory (flash and RAM) and peripherals (timers, serial ports, ADC, GPIO) **on one chip**, so one IC can control a product.

| Point | Microprocessor | Microcontroller |
|---|---|---|
| On the chip | CPU (and cache) only | CPU + memory + I/O peripherals |
| External parts | RAM, ROM, I/O chips needed | Few or none |
| Use | General computing (PC, laptop) | One dedicated job (washing machine, meter) |
| Cost and power | Higher | Lower |
| Example | Intel Core i5 | LPC2148 (ARM7TDMI core), STM32 |

An **embedded system** is a computer built into a product to do a dedicated job. The **ARM core** is the most widely used 32-bit embedded processor core. ARM (first *Acorn RISC Machine*, later *Advanced RISC Machines*) designs the core and **licenses** it; other companies build chips around it. The first ARM1 prototype was made in 1985.

# 1.2 The RISC Design Philosophy

**RISC (Reduced Instruction Set Computer)** aims at **simple but powerful instructions that execute in a single cycle at a high clock speed**. It reduces the complexity of the hardware and puts more of the work on the **compiler**. In a **CISC (Complex Instruction Set Computer)** more of the work is done by the hardware.

:::fig Where the complexity goes: CISC and RISC
type: draw
size: 460 118
text 115 106 "CISC" center bold size=8.5
text 345 106 "RISC" center bold size=8.5
poly 45 72 185 72 185 96 45 96 fill=cream thin
text 115 81 "Compiler (simple)" center
arrow 115 72 115 58 navy
text 122 62 "code generation" size=6.2
poly 25 14 205 14 205 58 25 58 fill=pink thin
text 115 38 "Processor (complex)" center bold
text 115 26 "greater hardware complexity" center size=6.4
poly 255 52 435 52 435 96 255 96 fill=cream thin
text 345 76 "Compiler (complex)" center bold
text 345 64 "greater compiler complexity" center size=6.4
arrow 345 52 345 38 navy
text 352 42 "code generation" size=6.2
poly 275 14 415 14 415 38 275 38 fill=green thin
text 345 23 "Processor (simple)" center
:::

RISC is built on **four major design rules**:

1. **Instructions:** a small number of instruction classes, each simple enough to run in **one cycle**. Every instruction has the **same fixed length**, so the pipeline can fetch the next one before decoding the present one. A complex operation (such as division) is built by the compiler or programmer from several simple instructions.
2. **Pipelines:** an instruction is broken into smaller steps that run **in parallel** in the pipeline. Ideally the pipeline advances by one step every cycle, giving maximum throughput. There is no microcode.
3. **Registers:** a **large general-purpose register set**. Any register can hold either data or an address, so registers act as fast local storage for all operations.
4. **Load-store architecture:** the processor works only on data held in **registers**. Separate **load** and **store** instructions move data between registers and memory. Memory accesses are slow, so a value loaded once can be used many times without going to memory again.

| Feature | CISC | RISC |
|---|---|---|
| Instruction set | Large, many complex instructions | Small, simple instructions |
| Instruction length | Variable | Fixed (32 bits in ARM state) |
| Cycles per instruction | Often many | Mostly one |
| Control unit | Often microprogrammed | Hardwired |
| Registers | Few, dedicated purposes | Many, general purpose |
| Memory operands | Data-processing instructions can use memory directly | Only load and store access memory |
| Pipelining | Difficult | Easy |
| Complexity in | Hardware | Compiler |
| Examples | Intel x86, 8051 | ARM, MIPS |

:::note Example 1 (load-store idea)
Add 1 to a counter in memory. A CISC processor may do it in one complex instruction such as `INC [ADDR]`. ARM needs four simple ones, but each is quick and easily pipelined:
```
        LDR   r1, =COUNT      ; r1 = address of COUNT
        LDR   r0, [r1]        ; load the value into a register
        ADD   r0, r0, #1      ; process it in the register
        STR   r0, [r1]        ; store it back
        AREA  D, DATA, READWRITE
COUNT   DCD   7
```
If COUNT held 7, it now holds **8**.
:::

# 1.3 The ARM Design Philosophy

Physical and commercial needs of embedded products drove the ARM design:

- **Low power consumption:** portable products run on batteries, so the core is kept small.
- **High code density:** memory is limited by cost and size, so programs must be compact. This matters most in phones and mass storage devices.
- **Low cost:** embedded systems are price sensitive and use **slow, low-cost memory**.
- **Small die area:** the less area the core takes, the more is left for peripherals on the same chip, and the cheaper the product.
- **Hardware debug technology:** engineers can see what is happening while the core runs code, which reduces development time and cost.

The ARM core is therefore **not a pure RISC architecture**. Its strength is not raw speed but **total effective system performance and low power consumption**.

## 1.3.1 Instruction set for embedded systems

ARM differs from pure RISC in these ways, each making it more suitable for embedded use:

| Feature | What it means | Benefit |
|---|---|---|
| Variable cycle execution for certain instructions | Not every ARM instruction takes one cycle. Load-store-multiple takes a varying number of cycles depending on the number of registers | Better performance (sequential memory accesses are faster) and better code density |
| Inline barrel shifter | One source register can be shifted before the ALU uses it, in the same instruction | More capable instructions; fewer instructions |
| Thumb 16-bit instruction set | A second instruction set of 16-bit instructions | Code density about 30% better than 32-bit code |
| Conditional execution | An instruction executes only if a condition is satisfied | Fewer branches, so better performance and density |
| Enhanced instructions | DSP instructions added: fast 16 × 16-bit multiply and saturating arithmetic | ARM can do some work that earlier needed a separate DSP chip |

# 1.4 Embedded System Hardware

:::fig An ARM-based embedded device (microcontroller)
type: draw
size: 460 205
poly 10 10 450 10 450 172 10 172 thin
text 16 162 "ARM-based chip" bold size=7
poly 30 118 112 118 112 154 30 154 fill=blue thin
text 71 139 "ARM processor" center bold size=6.8
text 71 128 "core + cache / MMU" center size=6
poly 140 118 222 118 222 154 140 154 fill=cream thin
text 181 139 "Memory" center bold size=6.8
text 181 128 "controller" center bold size=6.8
poly 250 118 332 118 332 154 250 154 fill=cream thin
text 291 139 "Interrupt" center bold size=6.8
text 291 128 "controller" center bold size=6.8
poly 358 118 440 118 440 154 358 154 fill=cream thin
text 399 139 "On-chip SRAM" center bold size=6.8
text 399 128 "boot ROM" center size=6
line 24 98 444 98 navy
text 78 102 "AHB (high-performance bus)" size=6.2
line 71 118 71 98 thin
line 181 118 181 98 thin
line 291 118 291 98 thin
line 399 118 399 98 thin
poly 190 68 270 68 270 86 190 86 fill=lav thin
text 230 74 "AHB-APB bridge" center bold size=6.5
line 230 98 230 86 thin
line 230 68 230 56 thin
line 24 56 444 56 gold
text 26 60 "APB (peripheral bus)" size=6.2
poly 30 20 100 20 100 44 30 44 fill=green thin
text 65 29 "Serial UART" center size=6.6
poly 115 20 185 20 185 44 115 44 fill=green thin
text 150 29 "Timers" center size=6.6
poly 200 20 270 20 270 44 200 44 fill=green thin
text 235 29 "GPIO" center size=6.6
poly 285 20 355 20 355 44 285 44 fill=green thin
text 320 29 "ADC" center size=6.6
poly 370 20 440 20 440 44 370 44 fill=green thin
text 405 29 "Real-time clock" center size=6.6
line 65 44 65 56 thin
line 150 44 150 56 thin
line 235 44 235 56 thin
line 320 44 320 56 thin
line 405 44 405 56 thin
poly 130 182 232 182 232 202 130 202 fill=pink thin
text 181 189 "External ROM, flash, DRAM" center size=6.2
arrow 181 154 181 182 navy
arrow 181 182 181 154 navy
arrow 291 184 291 154 red
text 298 180 "external interrupts" size=6.2
:::

The device has **four main hardware components**:

- **ARM processor:** controls the embedded device. It is a **core** (the execution engine) plus the surrounding parts that connect it to a bus: memory management and caches.
- **Controllers:** coordinate important blocks of the system. Two common ones are the **interrupt controller** and the **memory controller**.
- **Peripherals:** provide all the input-output of the chip, and make each device unique.
- **Bus:** carries information between the parts of the device.

## 1.4.1 ARM bus technology

A PC uses an *external* (off-chip) bus such as PCI to attach cards. Embedded devices use an **on-chip bus** inside the chip. Two classes of devices are attached to it:

- **Bus master:** a logical device able to **start** a data transfer on the bus. The ARM core is a bus master.
- **Bus slave:** a device that only **responds** to a transfer request from a master. Peripherals are slaves.

A bus has two architecture levels: the **physical level** (electrical characteristics and the bus width of 16, 32 or 64 bits) and the **protocol** (the logical rules for communication between processor and peripheral).

## 1.4.2 AMBA bus protocol

The **Advanced Microcontroller Bus Architecture (AMBA)** was introduced in **1996** and is widely adopted as the on-chip bus for ARM processors. Its benefit is **"plug and play"** for hardware developers: a peripheral designed once can be reused with different processors.

| Bus | Full name | Used for |
|---|---|---|
| ASB | ARM System Bus | First AMBA bus; bidirectional design |
| APB | ARM Peripheral Bus | Slower peripherals |
| AHB | ARM High-performance Bus | High data throughput; centralised multiplexed bus; higher clock speed; first with 64-bit and 128-bit widths |

Two variations of AHB: **Multi-layer AHB** allows several active bus masters (useful for parallel processing on several processors), and **AHB-Lite** is a subset limited to **one** bus master. A device may use several buses: AHB for fast blocks, APB for slow peripherals and a third for a proprietary external bus, joined by **bridges**.

## 1.4.3 Memory

An embedded system must have some memory to store and run code. Price, performance and power decide its **hierarchy, width and type**.

**Hierarchy:** the fastest memory (**cache**) is nearest the core; **secondary memory** is farthest. The closer to the core, the more it costs and the smaller it is.

- **Cache** lies between main memory and the core and speeds up data transfer. It raises average performance but makes execution time **less predictable**; small systems often have none.
- **Main memory:** about 256 KB to 256 MB (or more), usually in separate chips.
- **Secondary storage:** largest and slowest (disk, CD-ROM), up to gigabytes.

**Width** is the number of bits returned by each access: 8, 16, 32 or 64. It directly affects performance and cost. The table shows the number of cycles to **fetch one instruction**:

| Instruction size | 8-bit memory | 16-bit memory | 32-bit memory |
|---|---|---|---|
| ARM (32-bit) | 4 cycles | 2 cycles | 1 cycle |
| Thumb (16-bit) | 2 cycles | 1 cycle | 1 cycle |

:::note Example 2 (effect of memory width)
A routine needs 600 ARM instructions, or 900 Thumb instructions for the same work. Compare the fetch cycles on 16-bit and 32-bit memory.
**16-bit memory:** ARM 600 × 2 = **1200** cycles; Thumb 900 × 1 = **900** cycles, so Thumb is **faster**.
**32-bit memory:** ARM 600 × 1 = **600** cycles; Thumb 900 × 1 = **900** cycles, so ARM is faster.
**Memory needed:** ARM 600 × 4 = **2400** bytes; Thumb 900 × 2 = **1800** bytes (25% less).
This is why Thumb code suits systems with cheap, narrow memory.
:::

**Types of memory:**

| Type | Property | Use |
|---|---|---|
| ROM | Contents fixed at production; least flexible | High-volume products that never need an update; boot code |
| Flash ROM | Can be written as well as read, but slow to write | Device firmware and long-term data; erased and written by software, no extra hardware |
| DRAM | Lowest cost per megabyte; must be **refreshed** every few milliseconds; needs a DRAM controller | Main memory |
| SRAM | Needs no refresh; much faster; more area per bit | Fast small memory, caches |
| SDRAM | Synchronises with the processor bus clock; data is fetched internally and clocked out in bursts | High-speed main memory |

## 1.4.4 Peripherals

Embedded systems that interact with the outside world need peripherals. **All ARM peripherals are memory mapped:** the programming interface is a set of registers at particular memory addresses, reached with ordinary load and store instructions.

- **Memory controller:** connects different types of memory to the bus. At power-up it is configured in hardware so that some memory (usually ROM) is active for the initialisation code. Some memory must be set up by software: DRAM needs its timing and refresh rate programmed before use.
- **Interrupt controller:** decides which peripheral or device may interrupt the processor at a given time, by setting bits in its registers.

| Standard interrupt controller | Vector interrupt controller (VIC) |
|---|---|
| Sends an interrupt signal to the core when an external device requests service | More powerful: prioritises interrupts and quickly finds which device caused one |
| Can be programmed to ignore (mask) a device or a set of devices | Each source has its own priority and handler address |
| The handler finds the device by reading a register in the controller | It interrupts the core only if the new interrupt has a **higher priority** than the one being handled |
| All devices share one handler entry | Either calls the standard handler, or makes the core jump **directly** to the handler of that device |

# 1.5 Embedded System Software

Software drives the embedded system. Each layer uses a layer of abstraction to separate its code from the hardware.

:::fig Software abstraction layers executing on hardware
type: layers
labelw: 120
Application | the job of the product; user interface | green
Operating system | schedules tasks; shares memory and CPU time | blue
Initialisation and device drivers | boot code, start-up; standard interface to peripherals | cream
Hardware device | ARM processor, controllers, peripherals, bus | grey
:::

## 1.5.1 Initialisation (boot) code

This is the **first code executed on the board**. It takes the processor from the reset state to a state in which the operating system can run. It normally sets up the memory controller and processor caches and initialises some devices. It has **three phases**:

:::fig Three phases of the initialisation code
type: flow
1. Initial hardware configuration | set the platform to the state required by the image; example: memory remap | cream
2. Diagnostics | test the hardware; find and isolate faults | pink
3. Booting | load an image and hand control to it | green
:::

- **Initial hardware configuration** satisfies the requirements of the booted image, for example changing the memory map.
- **Diagnostics** are often built into the code to test whether the target hardware is in working order and to track down standard system-related faults.
- **Booting** loads an image and passes control to it. An image is loaded in many ways: copying the entire program (code and data) into RAM, or copying only a data area containing volatile variables into RAM. The **program counter** is then changed to point to the start of the image. The boot loader may be asked to choose between several operating systems or versions.

**Memory remapping:** on reset the ARM core starts at address **0x00000000**, so the initialisation code in **ROM must be there**. But the exception vector table is also at the bottom of memory, and an operating system wants to write its own vectors, which needs **RAM** at 0x00000000. So the start-up code **remaps** the memory.

:::fig Memory remapping (addresses are only an example)
type: draw
size: 460 122
text 120 111 "Before remapping" center bold
text 340 111 "After remapping" center bold
poly 80 76 170 76 170 102 80 102 fill=grey thin
text 125 86 "I/O registers" center
poly 80 50 170 50 170 76 80 76 fill=green thin
text 125 60 "RAM" center bold
poly 80 24 170 24 170 50 80 50 fill=cream thin
text 125 34 "Boot ROM" center bold
text 76 25 "0x00000000" right size=6.3
arrow 182 60 288 38 navy
arrow 182 38 288 60 red
poly 298 76 388 76 388 102 298 102 fill=grey thin
text 343 86 "I/O registers" center
poly 298 50 388 50 388 76 298 76 fill=cream thin
text 343 60 "Boot ROM" center bold
poly 298 24 388 24 388 50 298 50 fill=green thin
text 343 34 "RAM (vector table)" center bold size=6.6
text 392 25 "0x00000000" size=6.3
text 235 8 "The OS can now install its own vector table in the RAM at address 0" center size=6.6 italic
:::

## 1.5.2 Operating system

The initialisation process prepares the hardware for an operating system, which organises the system resources: peripherals, memory and processing time. ARM processors support more than 50 operating systems, in two main categories:

| Real-time operating system (RTOS) | Platform operating system |
|---|---|
| Provides a **guaranteed response time** to events | Needs a **memory management unit** and tends to need secondary storage |
| **Hard** real time: must respond in a set time or the system fails completely. **Soft** real time: a good response time is needed, but an overrun only degrades performance | Manages large, **non-real-time** applications |
| Systems running an RTOS generally have no secondary storage | Example: Linux on a hand-held device |

ARM has developed different core families for the two: ARM9 cores with a protection unit or caches for real-time control, and cores with an MMU (such as ARM926EJ-S) for platform operating systems.

## 1.5.3 Applications

The operating system schedules **applications**, code dedicated to handling a particular task. An application implements a processing task, while the operating system controls the environment. An embedded system may run one application or several at once. ARM processors are found in networking (home gateways, DSL modems), automotive, mobile phones, mass storage (hard drives) and imaging (printers).

# 1.6 The ARM Core Dataflow Model

:::fig ARM core dataflow model (von Neumann form: data and instructions share one bus)
type: draw
size: 460 236
text 240 226 "Data bus" bold size=7.2
line 60 220 420 220 navy
arrow 110 220 110 204 navy
poly 60 180 160 180 160 204 60 204 fill=cream thin
text 110 189 "Instruction decoder" center bold size=6.8
arrow 300 220 300 204 navy
arrow 392 144 392 220 navy
text 398 180 "Write" size=6.3
text 306 210 "Read" size=6.3
poly 250 180 350 180 350 204 250 204 fill=lav thin
text 300 189 "Sign extend" center bold size=6.8
arrow 300 180 300 170 navy
poly 90 128 366 128 366 170 90 170 fill=blue thin
text 228 154 "Register file r0 to r15" center bold size=7.6
text 228 141 "r13 = sp, r14 = lr, r15 = pc" center size=6.4
line 366 148 392 148 thin
arrow 160 128 160 94 thin
text 154 110 "Rn (A bus)" right size=6.3
arrow 250 128 250 116 thin
text 256 119 "Rm (B bus)" size=6.3
poly 205 98 295 98 295 116 205 116 fill=pink thin
text 250 104 "Barrel shifter" center bold size=6.8
arrow 250 98 250 94 thin
text 300 103 "N = shifted operand" size=6.2
poly 130 94 280 94 255 68 155 68 fill=green thin
text 205 78 "ALU (and MAC unit)" center bold size=6.8
pline 205 68 205 60 50 60 50 148 thin
arrow 50 148 90 148 thin
text 56 100 "Result bus" size=6.3
text 60 92 "Rd" size=6.3
poly 130 34 280 34 280 52 130 52 fill=cream thin
text 205 40 "Address register" center bold size=6.8
arrow 205 60 205 52 thin
poly 330 34 410 34 410 52 330 52 fill=grey thin
text 370 40 "Incrementer" center bold size=6.8
arrow 280 43 330 43 thin
pline 410 43 432 43 432 136 thin
arrow 432 136 366 136 thin
arrow 205 34 205 18 navy
text 205 8 "Address bus" center bold size=7.2
:::

How data flows through the core:

1. Data enters through the **data bus**: it may be an instruction or a data item. The **instruction decoder** translates each instruction before it is executed.
2. ARM uses a **load-store architecture**: load copies memory to registers; store copies registers to memory. No data-processing instruction works directly on memory.
3. Data items are placed in the **register file**: a bank of 32-bit registers. The **sign-extend** hardware converts signed 8-bit and 16-bit numbers to 32 bits as they are read from memory.
4. Most instructions have two source registers **Rn** and **Rm**, and one destination register **Rd**. Source operands are read over the internal buses **A** and **B**.
5. The **ALU** or the **MAC** (multiply-accumulate) unit takes Rn and Rm and computes a result, written to Rd over the **result bus**. For load and store, the ALU generates an address held in the **address register** and put on the address bus.
6. Rm can be pre-processed in the **barrel shifter** before it enters the ALU, so a wide range of expressions and addresses can be calculated.
7. For load-store-multiple, the **incrementer** updates the address register before the core reads or writes the next register.

# 1.7 Registers

General-purpose registers hold either data or an address. They are named with the letter **r** and a number. In **user mode** (a protected mode normally used for applications) up to **18 registers are active: 16 data registers and 2 status registers**. All are 32 bits wide.

:::fig Registers available in user mode
type: draw
size: 460 74
poly 10 40 34 40 34 60 10 60 fill=blue thin
text 22 47 "r0" center
poly 34 40 58 40 58 60 34 60 fill=blue thin
text 46 47 "r1" center
poly 58 40 82 40 82 60 58 60 fill=blue thin
text 70 47 "r2" center
poly 82 40 106 40 106 60 82 60 fill=blue thin
text 94 47 "r3" center
poly 106 40 130 40 130 60 106 60 fill=blue thin
text 118 47 "r4" center
poly 130 40 154 40 154 60 130 60 fill=blue thin
text 142 47 "r5" center
poly 154 40 178 40 178 60 154 60 fill=blue thin
text 166 47 "r6" center
poly 178 40 202 40 202 60 178 60 fill=blue thin
text 190 47 "r7" center
poly 202 40 226 40 226 60 202 60 fill=blue thin
text 214 47 "r8" center
poly 226 40 250 40 250 60 226 60 fill=blue thin
text 238 47 "r9" center
poly 250 40 274 40 274 60 250 60 fill=blue thin
text 262 47 "r10" center
poly 274 40 298 40 298 60 274 60 fill=blue thin
text 286 47 "r11" center
poly 298 40 322 40 322 60 298 60 fill=blue thin
text 310 47 "r12" center
poly 322 40 354 40 354 60 322 60 fill=cream thin
text 338 47 "r13 sp" center size=6.4
poly 354 40 386 40 386 60 354 60 fill=pink thin
text 370 47 "r14 lr" center size=6.4
poly 386 40 418 40 418 60 386 60 fill=green thin
text 402 47 "r15 pc" center size=6.4
poly 422 40 454 40 454 60 422 60 fill=lav thin
text 438 47 "cpsr" center size=6.4
text 166 24 "r0 to r12: general purpose (orthogonal)" center size=6.6
text 370 24 "special purpose" center size=6.6
text 438 24 "status" center size=6.6
text 230 8 "The spsr is the second status register; it exists only in the exception modes" center italic size=6.6
:::

| Register | Name | Special function |
|---|---|---|
| r13 | sp, stack pointer | Holds the address of the top of the stack in the current processor mode |
| r14 | lr, link register | The core puts the **return address** here when it calls a subroutine (BL) |
| r15 | pc, program counter | Holds the address of the next instruction to be fetched |
| cpsr | Current program status register | Flags, interrupt masks, state and mode |
| spsr | Saved program status register | Copy of the previous cpsr, kept when an exception occurs |

r13 and r14 can also be used as general-purpose registers, but it is dangerous to use r13 this way when an operating system is running, because it often assumes that r13 points to a valid stack. In ARM state registers r0 to r13 are **orthogonal**: any instruction that can be applied to r0 can equally be applied to the others.

# 1.8 Current Program Status Register (CPSR)

The ARM core uses the **cpsr** to monitor and control internal operations. It is a dedicated 32-bit register divided into four 8-bit fields: **flags, status, extension and control**. The status and extension fields are reserved in basic designs.

:::fig Format of the program status register
type: draw
size: 460 104
text 65 92 "Flags" center bold
text 180 92 "Status" center bold
text 270 92 "Extension" center bold
text 380 92 "Control" center bold
poly 10 56 32 56 32 80 10 80 fill=blue thin
text 21 65 "N" center bold
poly 32 56 54 56 54 80 32 80 fill=blue thin
text 43 65 "Z" center bold
poly 54 56 76 56 76 80 54 80 fill=blue thin
text 65 65 "C" center bold
poly 76 56 98 56 98 80 76 80 fill=blue thin
text 87 65 "V" center bold
poly 98 56 135 56 135 80 98 80 fill=grey thin
text 116 65 "Q, J" center size=6.4
poly 135 56 225 56 225 80 135 80 fill=grey thin
text 180 65 "reserved" center size=6.4
poly 225 56 315 56 315 80 225 80 fill=grey thin
text 270 65 "reserved" center size=6.4
poly 315 56 337 56 337 80 315 80 fill=pink thin
text 326 65 "I" center bold
poly 337 56 359 56 359 80 337 80 fill=pink thin
text 348 65 "F" center bold
poly 359 56 381 56 381 80 359 80 fill=cream thin
text 370 65 "T" center bold
poly 381 56 450 56 450 80 381 80 fill=green thin
text 415 65 "Mode (5 bits)" center bold size=6.6
text 21 46 "31" center size=6.2
text 43 46 "30" center size=6.2
text 65 46 "29" center size=6.2
text 87 46 "28" center size=6.2
text 116 46 "27, 24" center size=6.2
text 326 46 "7" center size=6.2
text 348 46 "6" center size=6.2
text 370 46 "5" center size=6.2
text 390 46 "4" center size=6.2
text 444 46 "0" center size=6.2
text 54 28 "Condition flags" center size=6.6
text 337 28 "Interrupt masks" center size=6.6
text 372 14 "Thumb state" center size=6.6
text 420 28 "Processor mode" center size=6.6
line 370 42 370 22 cons
line 337 42 337 36 cons
line 415 42 415 36 cons
line 54 42 54 36 cons
:::

## 1.8.1 Processor modes

The mode decides **which registers are active** and the **access rights to the cpsr**. A mode is either **privileged** (full read-write access to the cpsr) or **non-privileged** (read access to the control field, but read-write access to the condition flags). There are **seven modes**: six privileged and one non-privileged (**user**).

| Mode | Short | Privileged | Mode[4:0] | Entered when |
|---|---|---|---|---|
| Abort | abt | Yes | 10111 | An attempt to access memory fails |
| Fast interrupt request | fiq | Yes | 10001 | An FIQ interrupt is raised |
| Interrupt request | irq | Yes | 10010 | An IRQ interrupt is raised |
| Supervisor | svc | Yes | 10011 | After reset, and on SWI; the OS kernel usually runs here |
| System | sys | Yes | 11111 | Special version of user mode with full cpsr access |
| Undefined | und | Yes | 11011 | An undefined or unsupported instruction is met |
| User | usr | **No** | 10000 | Programs and applications |

## 1.8.2 Banked registers

The register file has **37 registers** in all. Of these, **20 are hidden** from a program at different times and are called **banked registers**. They are available only when the processor is in a particular mode; for example, abort mode has r13_abt, r14_abt and spsr_abt.

| User / System | FIQ | IRQ | Supervisor | Undefined | Abort |
|---|---|---|---|---|---|
| r0 to r7 | same | same | same | same | same |
| r8 to r12 | **r8_fiq to r12_fiq** | same | same | same | same |
| r13 (sp) | **r13_fiq** | **r13_irq** | **r13_svc** | **r13_und** | **r13_abt** |
| r14 (lr) | **r14_fiq** | **r14_irq** | **r14_svc** | **r14_und** | **r14_abt** |
| r15 (pc) | same | same | same | same | same |
| cpsr | same | same | same | same | same |
| no spsr | **spsr_fiq** | **spsr_irq** | **spsr_svc** | **spsr_und** | **spsr_abt** |

:::note Example 3 (counting the registers)
Unbanked: r0 to r15 and cpsr = 16 + 1 = **17**.
Banked: FIQ has r8 to r14 and spsr = 7 + 1 = **8**. IRQ, SVC, UND and ABT each have r13, r14 and spsr = 3 each, 4 × 3 = **12**.
Banked total = 8 + 12 = **20**. Register file = 17 + 20 = **37**.
:::

- Every mode except user can change the mode by writing directly to the mode bits of the cpsr. All modes except **system** have banked registers (a subset of the main 16); system mode shares the user mode registers.
- If the mode changes, a banked register of the new mode **replaces** the existing register. For example, after a change from user to irq mode, instructions still use r13 and r14, but these are r13_irq and r14_irq. The user registers r13_usr and r14_usr are not affected.
- The mode can be changed by a program that writes to the cpsr (in a privileged mode) or by hardware when the core responds to an **exception or interrupt**: reset, IRQ, FIQ, software interrupt, data abort, prefetch abort or undefined instruction.
- On an exception, the **cpsr is copied to the spsr** of the new mode. When returning, a special instruction restores the cpsr from the spsr. The spsr can be read and changed only in a privileged mode. Forcing a mode change by writing to the cpsr does **not** copy the cpsr to the spsr.

:::fig Changing from user mode to IRQ mode on an interrupt
type: flow
User mode | cpsr = user state; r13_usr, r14_usr in use | blue
IRQ raised | spsr_irq = cpsr; r14_irq = return address | pink
IRQ mode | r13_irq and r14_irq in use; IRQs masked | cream
Return | cpsr = spsr_irq; pc = return address | green
:::

## 1.8.3 State and instruction sets

The **state** of the core decides which instruction set is executed. There are three: **ARM, Thumb and Jazelle**. They cannot be mixed: instructions of only one set run at a time.

| | ARM (T = 0) | Thumb (T = 1) | Jazelle (T = 0, J = 1) |
|---|---|---|---|
| Instruction size | 32-bit | 16-bit | 8-bit |
| Core instructions | 58 | 30 | Over 60% of the Java bytecodes run in hardware; the rest in software |
| Conditional execution | Most instructions | Only branch instructions | – |
| Data processing | Access to barrel shifter and ALU | Separate barrel shifter and ALU instructions | – |
| Program status register | Read-write in privileged mode | No direct access | – |
| Register usage | 15 general-purpose registers + pc | 8 general-purpose + 7 high registers + pc | – |

At power-up the processor is in **ARM state**. The state is changed by a special branch instruction (BX), which sets or clears the T bit.

## 1.8.4 Interrupt masks

Interrupt masks stop specific interrupt requests from interrupting the processor. There are two request levels: **IRQ** (interrupt request) and **FIQ** (fast interrupt request). Setting **I = 1** (bit 7) masks IRQ; setting **F = 1** (bit 6) masks FIQ.

## 1.8.5 Condition flags

Flags are updated by comparisons and by ALU operations whose instruction has the **S** suffix.

| Flag | Name | Set (1) when |
|---|---|---|
| N | Negative | Bit 31 of the result is 1 |
| Z | Zero | The result is zero; often used to show equality |
| C | Carry | The result causes an unsigned carry (for subtraction, C = 1 means **no borrow**) |
| V | oVerflow | The result causes a **signed** overflow |
| Q | Saturation | An overflow or saturation occurred in an enhanced DSP instruction |

In these notes, a **capital letter means the flag is 1** and a small letter means 0. So nzCvqiFt_SVC means C = 1, F = 1 (FIQ masked), IRQ enabled, ARM state, supervisor mode.

:::note Example 4 (decoding a cpsr value)
What does **cpsr = 0x600000D3** tell us?
0x6 = 0110, so N = 0, **Z = 1, C = 1**, V = 0. The last byte 0xD3 = 1101 0011: **I = 1, F = 1**, T = 0, mode = 10011.
So the last result was zero with a carry, IRQ and FIQ are both masked, the core is in ARM state and in **supervisor mode**: nZCvqIFt_SVC.
**Reverse problem:** N and C set, IRQ masked, FIQ enabled, ARM state, IRQ mode: 1010 0000 … 1001 0010 = **0xA0000092**.
:::

:::note Example 5 (flags after addition and subtraction)
| Operation (S suffix) | Result | N | Z | C | V | Reason |
|---|---|---|---|---|---|---|
| 0x7FFFFFFF + 1 | 0x80000000 | 1 | 0 | 0 | 1 | Two positive numbers gave a negative one |
| 0xFFFFFFFF + 1 | 0x00000000 | 0 | 1 | 1 | 0 | Carry out of bit 31, result zero |
| 5 − 5 | 0x00000000 | 0 | 1 | 1 | 0 | Zero, no borrow |
| 3 − 5 | 0xFFFFFFFE | 1 | 0 | 0 | 0 | Negative, a borrow occurred |
| 0x80000000 − 1 | 0x7FFFFFFF | 0 | 0 | 1 | 1 | Negative minus positive gave positive |
:::

## 1.8.6 Conditional execution

Most ARM instructions have a **condition attribute**: the core compares it with the flags, and if they match the instruction executes; otherwise it is ignored. The two-letter code is added to the mnemonic, and when it is absent the condition is **AL** (always).

| Code | Meaning | Flags | Code | Meaning | Flags |
|---|---|---|---|---|---|
| EQ | Equal / zero | Z | HI | Unsigned higher | C and z |
| NE | Not equal | z | LS | Unsigned lower or same | c or Z |
| CS / HS | Carry set / unsigned higher or same | C | GE | Signed greater than or equal | N = V |
| CC / LO | Carry clear / unsigned lower | c | LT | Signed less than | N ≠ V |
| MI | Minus / negative | N | GT | Signed greater than | z and N = V |
| PL | Plus / positive or zero | n | LE | Signed less than or equal | Z or N ≠ V |
| VS / VC | Overflow / no overflow | V / v | AL | Always | Ignored |

Capital letters mean the flag is 1, small letters 0. Conditional execution removes branches, so it saves cycles and code.

# 1.9 Pipeline

A **pipeline** is the mechanism a RISC processor uses to execute instructions. It speeds up execution by **fetching the next instruction while other instructions are being decoded and executed**. It works like a car assembly line: each stage does one part of the job.

**ARM7 three-stage pipeline:** **Fetch** loads an instruction from memory; **Decode** identifies the instruction; **Execute** processes it and writes the result back to a register.

:::fig Three instructions in the ARM7 pipeline
type: draw
size: 460 100
text 150 90 "Fetch" center bold
text 260 90 "Decode" center bold
text 370 90 "Execute" center bold
text 60 68 "Cycle 1" center
text 60 42 "Cycle 2" center
text 60 16 "Cycle 3" center
poly 110 60 190 60 190 80 110 80 fill=blue thin
text 150 67 "ADD" center
poly 220 60 300 60 300 80 220 80 thin
poly 330 60 410 60 410 80 330 80 thin
poly 110 34 190 34 190 54 110 54 fill=cream thin
text 150 41 "SUB" center
poly 220 34 300 34 300 54 220 54 fill=blue thin
text 260 41 "ADD" center
poly 330 34 410 34 410 54 330 54 thin
poly 110 8 190 8 190 28 110 28 fill=green thin
text 150 15 "CMP" center
poly 220 8 300 8 300 28 220 28 fill=cream thin
text 260 15 "SUB" center
poly 330 8 410 8 410 28 330 28 fill=blue thin
text 370 15 "ADD" center
arrow 190 65 220 49 thin
arrow 190 39 220 23 thin
arrow 300 39 330 23 thin
:::

In cycle 1 the core fetches ADD. In cycle 2 it fetches SUB and decodes ADD. In cycle 3 ADD is executed, SUB is decoded and CMP is fetched. Placing instructions one after another like this is called **filling the pipeline**. Once full, the core completes **one instruction every cycle**.

| Core | Stages | Number | Notes |
|---|---|---|---|
| ARM7 | Fetch, Decode, Execute | 3 | Simple, low power |
| ARM9 | Fetch, Decode, Execute, Memory, Write | 5 | About 13% more throughput than ARM7 |
| ARM10 | Fetch, Issue, Decode, Execute, Memory, Write | 6 | About 34% more throughput than ARM7, but higher latency |

As the pipeline length increases, less work is done at each stage, so the processor can reach a **higher frequency** and performance increases. But **latency** also increases, because more cycles are needed to fill the pipeline, and there can be more **data dependency** between stages. Code can be written with *instruction scheduling* to reduce this.

:::note Example 6 (cycles with and without a pipeline)
How many cycles do 10 one-cycle instructions take on a 3-stage pipeline with no stalls or branches?
Pipelined: stages + (n − 1) = 3 + 9 = **12 cycles**. Without a pipeline: 3 × 10 = **30 cycles**. Speed-up = 30/12 = **2.5**.
For 1000 instructions: 3 + 999 = 1002 cycles against 3000, a speed-up of **2.99**, close to the ideal value 3.
:::

**Pipeline executing characteristics:**

- An instruction has been completely processed only when it passes through the **execute** stage. For example, an MSR that enables IRQs takes effect only when it has finished executing.
- In the execute stage the **pc always points to the address of the instruction plus 8 bytes** (two instructions ahead). In Thumb state it is the instruction address **plus 4**.
- Execution of a **branch**, or a direct change of the pc, makes the core **flush** its pipeline.
- ARM10 uses **branch prediction**, which reduces the effect of a flush by loading the predicted branch address before the instruction executes.
- An instruction in the execute stage will **complete even if an interrupt is raised**. Other instructions in the pipeline are abandoned, and the core starts filling the pipeline from the vector table.

:::note Example 7 (value of the pc)
```
0x8000  LDR  pc, [pc, #0]     ; the pc used here = 0x8000 + 8
0x8004  NOP
0x8008  DCD  jumpAddress      ; this word is loaded into the pc
```
While the LDR at 0x8000 executes, the pc holds 0x8000 + 8 = **0x8008**, so the word at 0x8008 is loaded and the core jumps to *jumpAddress*.
:::

# 1.10 Exceptions, Interrupts and the Vector Table

When an exception or interrupt occurs, the processor sets the **pc to a specific memory address** within a special range called the **vector table**. The entries are **instructions that branch to handlers**, the routines that deal with a particular exception.

The table is at **0x00000000**. On some processors it can be placed at a higher address, **0xFFFF0000**; operating systems such as Linux use this. Normal execution is suspended while the handler runs.

| Exception / interrupt | Short | Address | High address | Cause |
|---|---|---|---|---|
| Reset | RESET | 0x00000000 | 0xFFFF0000 | Power applied: first instruction executed; branches to the initialisation code |
| Undefined instruction | UNDEF | 0x00000004 | 0xFFFF0004 | The processor cannot decode an instruction |
| Software interrupt | SWI | 0x00000008 | 0xFFFF0008 | An SWI instruction runs; used to call an OS routine |
| Prefetch abort | PABT | 0x0000000C | 0xFFFF000C | Fetching an instruction from an address without the correct access permission; the abort is taken when it reaches execution |
| Data abort | DABT | 0x00000010 | 0xFFFF0010 | A data access without the correct permission |
| Reserved | – | 0x00000014 | 0xFFFF0014 | Not used |
| Interrupt request | IRQ | 0x00000018 | 0xFFFF0018 | External hardware interrupts the normal flow; only if I = 0 |
| Fast interrupt request | FIQ | 0x0000001C | 0xFFFF001C | Hardware needing a faster response; only if F = 0 |

Each entry is 4 bytes (one ARM instruction) except that FIQ, being **last**, lets its handler start right there without a branch.

:::fig What the core does when an exception occurs
type: steps
cols: 4
Save status | cpsr is copied to spsr of the new mode | cream
Save return address | pc is saved in lr (r14) of the new mode | blue
Change mode | mode bits set; ARM state; IRQ masked | green
Jump | pc = vector address | pink
:::

# 1.11 Core Extensions

Core extensions are **standard hardware components placed beside the ARM core**. They improve performance, manage resources and add functions. There are three:

:::fig The three core extensions
type: cards
cols: 3
Caches and TCM | cache: faster on average; TCM: fast and predictable; both can be used together | blue
Memory management | no protection; MPU: limited protection; MMU: full protection | cream
Coprocessor interface | extends the instruction set; CP15: cache, TCM and MMU control; vector floating point | green
:::

## 1.11.1 Cache and tightly coupled memory

A **cache** is a block of fast memory placed between main memory and the core. It lets the processor run most of the time without waiting for slow external memory. ARM has **two forms**:

- **Von Neumann-style cores** (ARM7): **one unified cache** for both data and instructions.
- **Harvard-style cores** (ARM9 and later): **separate** instruction and data caches.

A cache gives an overall increase in performance but **unpredictable** execution time. Real-time systems need code that is **deterministic**: the time for loading and storing must be predictable. This is achieved with **tightly coupled memory (TCM)**: fast SRAM close to the core that guarantees the clock cycles needed to fetch instructions or data. TCMs appear as memory in the address map. Combining both gives **improved performance and predictable real-time response**.

## 1.11.2 Memory management

Embedded systems often use several memory devices, so a method is needed to organise them and protect the system from applications making wrong accesses.

| Type | Protection | Use |
|---|---|---|
| Non-protected memory | Fixed; very little flexibility | Small, simple embedded systems |
| MPU (memory protection unit) | Uses a limited number of memory **regions**, controlled by special coprocessor registers, each with its own access permissions | Systems that need protection but not a complex memory map |
| MMU (memory management unit) | The most comprehensive: a set of **translation tables** in main memory gives fine control and virtual-to-physical address mapping | Platform operating systems that support multitasking |

## 1.11.3 Coprocessors

A coprocessor **extends the processing features of the core** by extending the instruction set or by providing configuration registers. More than one can be attached through the coprocessor interface. It is accessed through a group of dedicated ARM instructions with a load-store type interface. **Coprocessor 15** uses such instructions to control the cache, TCMs and memory management. A coprocessor can also add new instructions, such as **vector floating-point (VFP)** operations. If the decode stage sees a coprocessor instruction and the coprocessor is absent, the core takes an **undefined instruction** exception, so its action can be emulated in software.

# 1.12 Lab Program 1: Observing Registers and CPSR in Keil

**Aim:** using Keil µVision, observe the registers, memory dump and CPSR with a simple assembly language program.

```
        AREA   PROG1, CODE, READONLY
        ENTRY
        MOV    r0, #0x25         ; r0 = 0x25
        MOV    r1, #0x37         ; r1 = 0x37
        ADDS   r2, r0, r1        ; r2 = 0x5C, all flags 0
        SUBS   r3, r0, r1        ; r3 = 0xFFFFFFEE, N = 1, C = 0 (borrow)
        SUBS   r4, r0, r0        ; r4 = 0, Z = 1, C = 1
        LDR    r5, =RESULT       ; r5 = address in RAM
        STR    r2, [r5]          ; see 0x5C in the memory window
STOP    B      STOP              ; stay here
        AREA   DATA1, DATA, READWRITE
RESULT  DCD    0
        END
```

| After the instruction | Register | N | Z | C | V |
|---|---|---|---|---|---|
| ADDS r2, r0, r1 | r2 = 0x0000005C | 0 | 0 | 0 | 0 |
| SUBS r3, r0, r1 | r3 = 0xFFFFFFEE | 1 | 0 | 0 | 0 |
| SUBS r4, r0, r0 | r4 = 0x00000000 | 0 | 1 | 1 | 0 |

**Procedure:** create a new µVision project and choose the device (for example LPC2148); add the `.s` file; build the target (F7); start the debugger (Ctrl + F5); single-step with F11 while watching the **Registers** window (r0 to r15, CPSR, SPSR); open the **Memory** window and type the address in r5 to see the dump. ARM stores words in **little-endian** form by default, so 0x0000005C appears as the bytes 5C 00 00 00.

# 1.13 Practice (with answers)

:::panel
1. **Which cpsr value means: all flags 0, IRQ enabled, FIQ masked, ARM state, user mode?** nzcvqiFt_USER: 0100 0000 with mode 10000 gives 0101 0000 = **0x00000050**.
2. **Which mode is Mode[4:0] = 11011?** Undefined mode. **And 11111?** System mode.
3. **An instruction is at 0x00009000. What does it read from the pc?** In ARM state 0x9000 + 8 = **0x9008**; for Thumb, **0x9004**.
4. **After 0x40000000 + 0x40000000 with ADDS, what are the flags?** Result 0x80000000: N = 1, Z = 0, C = 0, **V = 1**.
5. **How many cycles do 50 one-cycle instructions take on ARM9 (5 stages, no stalls)?** 5 + 49 = **54**.
6. **How many registers can a user-mode program see?** 17: r0 to r15 and cpsr. There is no spsr in user mode.
7. **At which address does the core look when an IRQ arrives?** **0x00000018** (or 0xFFFF0018 with high vectors).
8. **How many 8-bit memory accesses fetch 20 ARM instructions?** 20 × 4 = **80**.
:::

# Quick Revision

:::panel
- RISC rules: simple one-cycle instructions, pipelines, large register set, load-store architecture.
- ARM is not pure RISC: variable-cycle instructions, barrel shifter, Thumb, conditional execution, DSP instructions.
- Hardware: ARM processor, controllers, peripherals, bus. AMBA: ASB, APB (slow), AHB (fast).
- Boot code: hardware configuration, diagnostics, booting; memory remap puts RAM at address 0.
- 37 registers, 20 banked. r13 = sp, r14 = lr, r15 = pc. FIQ has the most banked registers (r8 to r14).
- cpsr: N Z C V flags (31 to 28), I (7), F (6), T (5), mode (4 to 0). Seven modes; only user is non-privileged.
- Pipelines: ARM7 3 stages, ARM9 5, ARM10 6. pc = address of the executing instruction + 8.
- Vectors: Reset 00, Undef 04, SWI 08, PABT 0C, DABT 10, IRQ 18, FIQ 1C.
- Core extensions: cache and TCM, memory management (none, MPU, MMU), coprocessors.
:::

# 1.14 Important Exam Questions

:::panel
1. Explain the RISC design philosophy with its four design rules. Compare RISC and CISC.
2. Explain the ARM design philosophy. How is the ARM instruction set suited to embedded systems?
3. With a neat diagram, explain the hardware components of an ARM-based embedded device.
4. Explain the AMBA bus protocol. Differentiate between ASB, APB and AHB.
5. Explain embedded system software: initialisation code, operating system and applications. What is memory remapping?
6. With a neat diagram, explain the ARM core dataflow model.
7. Explain the registers available in user mode. What are the functions of r13, r14 and r15?
8. Draw the format of the CPSR and explain each field. Decode cpsr = 0x600000D3.
9. Explain the seven processor modes and the banked registers of ARM.
10. What is a pipeline? Compare the pipelines of ARM7, ARM9 and ARM10. List the pipeline executing characteristics.
11. What are exceptions and interrupts? Write the ARM vector table and explain each entry.
12. Explain the core extensions: cache and TCM, memory management and coprocessors.
:::
