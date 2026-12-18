---
code: 1BESC104E
subject: Essentials of Information Technology
scheme: VTU 2025 Scheme
module: 1
title: Data Storage and Data Manipulation
syllabus: Data storage: bits and their storage, main memory, mass storage, representing information as bit patterns, the binary system, storing integers, storing fractions. Data manipulation: computer architecture, machine language, program execution, arithmetic/logic instructions, communicating with other devices. (Text: J. Glenn Brookshear and Dennis Brylow, Computer Science: An Overview, 12th edition, Pearson: Chapter 1 (1.1 to 1.7), Chapter 2 (2.1 to 2.5))
---

# 1.1 Bits and Their Storage

Inside a computer, all information (numbers, text, images, sound, programs) is encoded as patterns of **0s and 1s**. Each digit is a **bit** (binary digit). A bit is simply a symbol; its meaning depends on the application: a numeric value, a character, part of an image, or a true/false condition.

## 1.1.1 Boolean operations and gates

The operations that manipulate true (1) and false (0) values are **Boolean operations**:

| Inputs | AND | OR | XOR (exclusive OR) |
|---|---|---|---|
| 0, 0 | 0 | 0 | 0 |
| 0, 1 | 0 | 1 | 1 |
| 1, 0 | 0 | 1 | 1 |
| 1, 1 | 1 | 1 | 0 |

**NOT** has one input and reverses it. A **gate** is a device (today a tiny transistor circuit) that produces the output of a Boolean operation from its inputs. Gates are the building blocks of computers.

## 1.1.2 Flip-flops

A **flip-flop** is a circuit built from gates whose **output stays at 0 or 1 until a pulse on an input causes it to change**: it can **store one bit**. When both inputs are 0 the output remains in its current state; a temporary 1 on the upper input sets the output to 1, and a temporary 1 on the lower input resets it to 0. Flip-flops are used to build registers and fast memory. Other storage techniques use capacitors (DRAM: a charge that must be **refreshed** many times a second), magnetism (hard disks) and light reflection (optical discs).

## 1.1.3 Hexadecimal notation

Long bit patterns are hard to read, so **hexadecimal (base-16) notation** is used as shorthand: each group of **4 bits** is written as one symbol 0 to 9, A to F.

| Bits | Hex | Bits | Hex | Bits | Hex | Bits | Hex |
|---|---|---|---|---|---|---|---|
| 0000 | 0 | 0100 | 4 | 1000 | 8 | 1100 | C |
| 0001 | 1 | 0101 | 5 | 1001 | 9 | 1101 | D |
| 0010 | 2 | 0110 | 6 | 1010 | A | 1110 | E |
| 0011 | 3 | 0111 | 7 | 1011 | B | 1111 | F |

For example, 10110101 is written **B5** and 1010010011001000 is **A4C8**.

# 1.2 Main Memory

**Main memory** is the computer's working storage, holding the programs being run and their data.

- **Organisation:** memory consists of a large number of **cells**, each typically **8 bits (one byte)**. The bits of a cell are thought of as a row, with the **high-order (most significant) bit** at the left end and the **low-order (least significant) bit** at the right end.
- **Addresses:** each cell has a unique **address**, a number starting at 0, so cells are ordered and can be accessed individually; consecutive cells can store longer patterns.
- **Random access memory (RAM):** any cell can be accessed independently in any order in the same time. Most RAM is **dynamic RAM (DRAM)** (capacitors, needs refreshing); **static RAM (SRAM)** (flip-flops) is faster and used in caches. RAM is **volatile**: its contents are lost when power is switched off.
- **Measuring capacity:** memory sizes are naturally powers of 2: **1 KB (kilobyte) = 2^{10} = 1024 bytes**, 1 MB = 2^{20} bytes, 1 GB = 2^{30} bytes, 1 TB = 2^{40} bytes. (Storage makers often use 1 KB = 1000 bytes; the units KiB, MiB, GiB distinguish the binary values.)

:::note Example 1 (addresses)
How many memory cells can be addressed with 16-bit addresses, and what is the capacity if each cell holds one byte?
2^{16} = **65 536 cells** = 65 536 bytes = **64 KB**. (A 32-bit address can reach 2^{32} bytes = 4 GB, which is why 64-bit addresses are used in modern computers.)
:::

# 1.3 Mass Storage

Because main memory is volatile and limited, computers use **mass (secondary) storage**, which is **non-volatile, larger and cheaper per byte, but slower**.

| Device | How it stores bits | Features |
|---|---|---|
| **Magnetic disk (hard disk, HDD)** | Magnetised spots on spinning platters, read by heads on an arm; data in circular **tracks** divided into **sectors**; a **cylinder** is the set of tracks at one arm position | Large capacity, cheap; mechanical, so slower: **seek time** (move the head), **rotation delay (latency)**, **access time** = seek + latency, and **transfer rate** |
| **Optical disc (CD, DVD, Blu-ray)** | Pits and lands on a reflective surface along a single spiral track, read by a laser | Removable, cheap; CD about 700 MB, DVD about 4.7 GB, Blu-ray 25 GB per layer |
| **Flash memory (USB drives, SD cards, solid-state drives SSD)** | Electrons trapped in tiny chambers of silicon chips; no moving parts | Fast, rugged, silent, low power; limited number of erase cycles; SSDs have replaced hard disks in most laptops |
| Magnetic tape | Magnetised tape on reels | Very cheap, sequential access; used for archives and backups |

:::note Example 2 (disk access time)
A hard disk spins at 7200 rpm and has an average seek time of 9 ms. Find the rotation time, the average rotation delay and the average access time.
One rotation = 60/7200 s = **8.33 ms**; average latency (half a rotation) = **4.17 ms**; average access time = 9 + 4.17 = **13.17 ms**. (An SSD has no moving parts: access times are well under 0.1 ms.)
:::

**Storing files:** data are stored in units called **files**. A disk's sector is a **physical record**; the program's view of the data is a **logical record**. Data are moved between devices through **buffers** (temporary storage areas in memory).

# 1.4 Representing Information as Bit Patterns

## 1.4.1 Representing text

Text is represented by a **code** in which each symbol (letter, digit, punctuation) is given a unique bit pattern.

- **ASCII** (American Standard Code for Information Interchange) uses **7 bits** (stored in 8-bit bytes) for 128 characters: English letters, digits, punctuation and control codes. For example "A" = 01000001 (hex 41), "a" = 01100001 (hex 61), "0" = 00110000 (hex 30).
- **Unicode** assigns a unique code to the characters of almost all the world's languages (Kannada, Hindi, Chinese, emoji). **UTF-8** stores ASCII characters in one byte and other characters in 2 to 4 bytes, and is the standard on the web.
- A file of text characters in such a code is a **text file**.

:::note Example 3 (encoding text)
Encode the word Hi in ASCII.
H = 72 = **01001000** (hex 48); i = 105 = **01101001** (hex 69). The word is stored as the two bytes 01001000 01101001.
:::

## 1.4.2 Representing numeric values

Storing numbers as characters is inefficient (the number 25 would need two bytes in ASCII). Instead numbers are stored in **binary notation**: 8 bits can represent 0 to 255; 16 bits, 0 to 65 535. Integers and fractions are stored as described in Sections 1.6 and 1.7.

## 1.4.3 Representing images

- **Bit map (raster) techniques:** the image is a collection of dots called **pixels** (picture elements). Black-and-white images need 1 bit per pixel. Colour images usually use the **RGB** encoding: **one byte each for the red, green and blue intensities** (24 bits per pixel, about 16.7 million colours), or a **luminance and chrominance** encoding. Bit maps cannot be scaled up without becoming grainy. Formats: BMP, GIF, JPEG, PNG.
- **Vector techniques:** the image is described as a collection of **geometric shapes** (lines, curves) that can be drawn at any size without losing quality: fonts (TrueType, PostScript), CAD drawings, SVG graphics.

:::note Example 4 (size of an image)
How much memory does an uncompressed full-HD colour image of 1920 × 1080 pixels need with 24-bit RGB colour?
Pixels = 1920 × 1080 = 2 073 600; bytes = 2 073 600 × 3 = **6 220 800 bytes ≈ 6.22 MB**. This is why images are usually **compressed** (JPEG reduces it many times).
:::

## 1.4.4 Representing sound

Sound is recorded by **sampling** the amplitude of the sound wave at regular intervals and storing each sample as a number. Music CDs use **44 100 samples per second** with **16 bits per sample** for each of 2 stereo channels. **MIDI** instead stores instructions (which note on which instrument, for how long), like a musical score, giving much smaller files.

:::note Example 5 (size of CD-quality sound)
Find the data rate and the storage for one minute of CD-quality stereo sound.
Rate = 44 100 × 16 × 2 = **1 411 200 bits per second** (about 1.4 Mbps); one minute = 1 411 200 × 60/8 = **10.58 MB**. (MP3 compression reduces this about ten times.)
:::

# 1.5 The Binary System

In **binary notation**, the position of each digit has a weight that is a **power of 2**: from the right, 1, 2, 4, 8, 16, ... To find the value, add the weights of the positions holding 1. For example, 100101 = 32 + 4 + 1 = **37**.

**Decimal to binary:** divide repeatedly by 2 and record the remainders; the remainders read **from last to first** give the binary number. For example, 13 → 13/2 = 6 r 1, 6/2 = 3 r 0, 3/2 = 1 r 1, 1/2 = 0 r 1 → **1101**.

**Binary addition:** 0 + 0 = 0, 1 + 0 = 1, 1 + 1 = 10 (0, carry 1), 1 + 1 + 1 = 11 (1, carry 1), working from right to left as in decimal.

:::note Example 6 (binary addition)
Add 00111010 and 00011011.
Working right to left with carries: 00111010 + 00011011 = **01010101**. Check: 58 + 27 = 85.
:::

**Fractions in binary:** a **radix point** is used; positions to its right have weights 1/2, 1/4, 1/8, ... For example **101.101 = 4 + 1 + 1/2 + 1/8 = 5 5/8 = 5.625**, and 1011.101 = 11.625.

# 1.6 Storing Integers

## 1.6.1 Two's complement notation

The most popular system for representing integers is **two's complement notation**, which uses a fixed number of bits (8, 16, 32 or 64).

- The **leftmost bit is the sign bit**: 0 for non-negative, 1 for negative numbers.
- Positive numbers are stored in ordinary binary. To get the pattern for a **negative** number, write the positive value in binary, then **copy the bits from the right up to and including the first 1, and complement the remaining bits** (equivalently, invert all bits and add 1).
- With n bits, the range is **−2^{n−1} to 2^{n−1} − 1**: for 8 bits, **−128 to +127**; for 4 bits, −8 to +7.

**Addition in two's complement:** add the patterns exactly as in binary addition, **discarding any carry out of the leftmost bit**. The same circuit therefore handles addition and subtraction (subtract by adding the negative).

:::note Example 7 (two's complement)
(a) Represent +6 and −6 in 8-bit two's complement. (b) Compute 5 + (−3).
(a) +6 = **00000110**; −6: copy up to the first 1 (10), complement the rest: **11111010**.
(b) 5 = 00000101, −3 = 11111101. Sum = 1 00000010; discard the carry: **00000010 = +2**.
:::

**Overflow:** if the result of an addition lies **outside the range** of the notation, it cannot be represented correctly. In two's complement, overflow is detected when **two numbers of the same sign are added and the result has the opposite sign**. For example, in 8 bits, 100 + 50 = 150 gives the pattern 10010110, which reads as **−106**: an overflow error. Using more bits (16, 32, 64) reduces but does not eliminate overflow.

## 1.6.2 Excess notation

In **excess notation**, each value is represented by the binary pattern of (value + a fixed **excess**). With 4 bits, **excess-8** notation represents −8 to +7: 1000 represents 0, 1011 represents +3, 0011 represents −5 and 0000 represents −8. The patterns are the two's complement patterns with the sign bit reversed. Excess notation is used for the exponent in floating-point numbers.

**Comparison of 4-bit two's complement and excess-8 patterns:**

| Value | Two's complement | Excess-8 | Value | Two's complement | Excess-8 |
|---|---|---|---|---|---|
| +7 | 0111 | 1111 | −1 | 1111 | 0111 |
| +6 | 0110 | 1110 | −2 | 1110 | 0110 |
| +5 | 0101 | 1101 | −3 | 1101 | 0101 |
| +4 | 0100 | 1100 | −4 | 1100 | 0100 |
| +3 | 0011 | 1011 | −5 | 1011 | 0011 |
| +2 | 0010 | 1010 | −6 | 1010 | 0010 |
| +1 | 0001 | 1001 | −7 | 1001 | 0001 |
| 0 | 0000 | 1000 | −8 | 1000 | 0000 |

# 1.7 Storing Fractions: Floating-Point Notation

To store numbers with fractional parts, computers use **floating-point notation**, similar to scientific notation: a **sign bit**, an **exponent field** and a **mantissa field**. Brookshear's teaching format uses one byte:

- **bit 1: sign** (0 = positive, 1 = negative);
- **bits 2 to 4: exponent** in **excess-4 (3-bit) notation**;
- **bits 5 to 8: mantissa**, the bits of the number placed to the right of an imagined radix point.

To **decode**: write the mantissa after a radix point, then move the point **right** by the exponent (if positive) or **left** (if negative), and apply the sign. To **encode**: write the value in binary, take the bits starting from the **leftmost 1** as the mantissa (**normalised form**), and set the exponent to how far the point must move.

:::note Example 8 (floating point)
(a) Decode 01101011. (b) Encode 1 1/8. (c) Encode 2 5/8 and find the error.
(a) Sign 0 (+); exponent 110 = 6 − 4 = +2; mantissa .1011 → move the point 2 places right: 10.11 = **2 3/4 = 2.75**.
(b) 1 1/8 = 1.001 in binary = .1001 × 2^{1}: exponent 1 + 4 = 5 = 101; mantissa 1001 → **01011001**.
(c) 2 5/8 = 10.101 = .10101 × 2^{2}: only four mantissa bits fit, so the last 1 is lost: stored 0 110 1010 = 10.10 = **2.5**. The **truncation (round-off) error** is 2 5/8 − 2 1/2 = **1/8**.
:::

**Truncation (round-off) errors** occur when part of the value does not fit in the mantissa. Some values such as 1/10 have **non-terminating binary expansions** (0.1 = 0.000110011...), so they can never be stored exactly; this is why adding 0.1 ten times may not give exactly 1 on a computer. Errors can be reduced by using longer mantissas (the **IEEE 754** standard uses 32-bit single and 64-bit double precision) and by adding small numbers together before adding them to large ones.

# 1.8 Data Manipulation: Computer Architecture

## 1.8.1 CPU basics

The circuitry that performs operations on data is the **central processing unit (CPU)**, today a single chip called a **microprocessor**. It has three parts:

- **Arithmetic/logic unit (ALU):** performs the operations (addition, AND, shifts).
- **Control unit:** coordinates the activities of the machine (fetching and decoding instructions).
- **Registers:** a small set of very fast storage cells inside the CPU, used to hold data being processed (**general-purpose registers**) and for special purposes (**program counter, instruction register**). **Cache memory** between registers and main memory holds recently used data.

The CPU and main memory are connected by wires called a **bus**, over which the CPU reads data (supplying an address and a read signal) and writes data. To add two numbers stored in memory: (1) load one value from memory into a register; (2) load the other into another register; (3) activate the addition circuitry with the registers as inputs and a third register for the result; (4) store the result in memory; (5) stop.

## 1.8.2 The stored-program concept

Early computers were "programmed" by rewiring. The breakthrough (credited to John von Neumann) was the **stored-program concept**: **a program can be encoded as bit patterns and stored in main memory along with the data**, so the CPU can fetch and execute it, and the program can be changed simply by changing memory contents. Almost all computers follow this **von Neumann architecture**.

# 1.9 Machine Language

The bit-encoded instructions that a CPU can recognise and execute are its **machine instructions**, and together they form its **machine language**.

- **Instruction repertoire:** **RISC** (reduced instruction set computer: few, simple, fast instructions, as in ARM processors in mobile phones) versus **CISC** (complex instruction set computer: many complex instructions, as in Intel x86 processors).
| RISC | CISC |
|---|---|
| Small set of simple instructions | Large set of complex instructions |
| Each instruction executes quickly (often one clock cycle) | One instruction may do a lot of work (several cycles) |
| Simpler, cheaper, low-power chips | Complex chips; programs are shorter |
| Example: ARM (smartphones, tablets) | Example: Intel and AMD x86 (PCs, laptops) |

- Instructions fall into three categories: **data transfer** (LOAD, STORE, I/O), **arithmetic/logic** (ADD, AND, OR, XOR, SHIFT, ROTATE) and **control** (JUMP, conditional JUMP, HALT).
- Each instruction has an **op-code** (which operation) and an **operand field** (the registers, memory addresses or values involved).

**Brookshear's simple machine** has 16 general-purpose registers (0 to F), 256 memory cells (addresses 00 to FF) and **2-byte instructions** written as 4 hex digits: the first digit is the op-code.

| Op-code | Operand | Meaning |
|---|---|---|
| 1 | RXY | LOAD register R with the bit pattern in memory cell XY |
| 2 | RXY | LOAD register R with the bit pattern XY |
| 3 | RXY | STORE the bit pattern in register R in memory cell XY |
| 4 | 0RS | MOVE the bit pattern in register R to register S |
| 5 | RST | ADD the patterns in registers S and T as two's complement integers; result in R |
| 6 | RST | ADD the patterns in registers S and T as floating-point numbers; result in R |
| 7 | RST | OR the patterns in S and T; result in R |
| 8 | RST | AND the patterns in S and T; result in R |
| 9 | RST | XOR the patterns in S and T; result in R |
| A | R0X | ROTATE the pattern in register R one bit to the right X times |
| B | RXY | JUMP to the instruction at XY if register R equals register 0 |
| C | 000 | HALT execution |

:::note Example 9 (decoding machine instructions)
Decode: 35A7, 2304, 5786, B258.
**35A7:** store the contents of register 5 in memory cell A7. **2304:** load register 3 with the value 04. **5786:** add registers 8 and 6 (two's complement) and put the result in register 7. **B258:** if register 2 equals register 0, jump to the instruction at address 58.
:::

:::note Example 10 (a machine-language program)
Write a program that adds the numbers in memory cells A0 and A1 and stores the sum in cell A2.
**15A0** (load register 5 from cell A0), **16A1** (load register 6 from cell A1), **5056** (add registers 5 and 6, result in register 0), **30A2** (store register 0 in cell A2), **C000** (halt).
:::

# 1.10 Program Execution

The CPU executes a program by repeating the **machine cycle**, controlled by two special registers: the **program counter (PC)**, which holds the **address of the next instruction**, and the **instruction register (IR)**, which holds the **instruction being executed**.

:::fig The machine cycle
type: steps
cols: 3
1. Fetch | read the instruction at the address in the PC into the IR; increment the PC by 2 (instruction length) | blue
2. Decode | the control unit splits the IR into op-code and operands and decides what to do | cream
3. Execute | activate the circuitry (ALU, memory, I/O); a JUMP changes the PC | green
:::

A **clock** (oscillator) generates pulses that coordinate the cycle; its speed is measured in **hertz** (modern CPUs run at several GHz). Performance is also measured in **MIPS** (millions of instructions per second) and **FLOPS** (floating-point operations per second). A **JUMP** instruction works simply by placing a new address in the PC, so the next fetch comes from there. **Programs versus data:** both are bit patterns in memory; the machine treats a pattern as an instruction only if the PC points to it.

**Example trace** of the program of Example 10, loaded at address 00: the PC starts at 00; fetch 15A0 (PC → 02), decode, execute (register 5 ← cell A0); fetch 16A1 (PC → 04) ... fetch 5056 (PC → 06), add; fetch 30A2 (PC → 08), store; fetch C000 (PC → 0A), halt.

# 1.11 Arithmetic/Logic Instructions

## 1.11.1 Logic operations and masking

AND, OR and XOR are applied **bit by bit** to two patterns. An important use is **masking**, where one operand (the **mask**) selects which bits of the other are affected:

- **AND with a mask** containing 0s **clears** the corresponding bits and keeps the others: 10110110 AND 00001111 = **00000110** (keeps the low four bits).
- **OR with a mask** containing 1s **sets** the corresponding bits: 00110110 OR 10000000 = **10110110** (sets the leftmost bit).
- **XOR with a mask** of 1s **complements (inverts)** the corresponding bits: 10110110 XOR 11111111 = **01001001**.

## 1.11.2 Rotation and shift operations

- **Rotation (circular shift):** the bits move left or right, and the bit that falls off one end is placed at the other end. Rotating 01100101 (hex 65) one bit to the right gives **10110010 (hex B2)**.
- **Logical shift:** the bit that falls off is discarded, and a 0 fills the vacated position. Shifting left by one doubles a binary number; shifting right halves it.
- **Arithmetic shift:** keeps the sign bit unchanged (for two's complement numbers).

## 1.11.3 Arithmetic operations

The ALU performs addition (and subtraction by adding the two's complement), multiplication and division. Separate circuits handle **two's complement** integers and **floating-point** values, because the bit patterns mean different things (hence op-codes 5 and 6 above).

# 1.12 Communicating with Other Devices

- **Controllers and ports:** communication between the CPU and peripheral devices (keyboard, display, printer, disk) is handled through a **controller** (a small circuit board or chip, often with its own microprocessor) connected to the bus. A controller attaches to a device through a **port**; standards such as **USB** allow one controller to serve many devices.
- **Memory-mapped I/O:** the controller's registers are given memory addresses, so the CPU communicates with the device using ordinary LOAD and STORE instructions.
- **Direct memory access (DMA):** a controller can transfer data **directly to and from main memory** without the CPU, which is then free for other work (for example while a disk sector is read). This adds traffic on the bus (the **von Neumann bottleneck**).
- **Handshaking:** two-way exchange of **status words** between the computer and a device (for example a printer reports "paper jam" or "ready") to coordinate transfers.
- **Communication media:** **parallel** communication sends several bits at once on separate lines (fast over short distances, as on internal buses); **serial** communication sends bits one after another on a single line (simpler and cheaper; USB, Ethernet, SATA). Wireless links (Wi-Fi, Bluetooth) also send data serially.
- **Communication rates:** measured in **bits per second (bps)**: Kbps, **Mbps** (millions), Gbps. The maximum rate of a channel is its **bandwidth**.

:::note Example 11 (transfer time)
How long does it take to download a 500 MB file over a 100 Mbps connection (ignoring overheads)?
500 MB = 500 × 8 = 4000 megabits; time = 4000/100 = **40 seconds**.
:::

## 1.12.1 Practice problems (with answers)

:::panel
1. Write the hex form of 1101 0011 1010. Answer: D3A.
2. Convert 101101 to decimal and 25 to binary. Answer: 45; 11001.
3. Write −17 in 8-bit two's complement. Answer: 11101111.
4. Decode the floating-point byte 00111100. Answer: sign 0, exponent 011 = −1, mantissa .1100 → 0.011 = 3/8.
5. What does instruction 2A33 do? Answer: loads register A with the value 33 (hex).
6. Find 10101010 AND 11110000, and 10101010 XOR 11110000. Answer: 10100000; 01011010.
:::

# Quick Revision

:::panel
- Bit = 0/1; Boolean AND, OR, XOR, NOT; gates; flip-flop stores one bit; hex = 4 bits per digit.
- Main memory: byte cells with addresses; RAM (DRAM, SRAM), volatile; 1 KB = 1024 bytes.
- Mass storage: magnetic disk (tracks, sectors, seek time, latency, transfer rate), optical discs, flash/SSD, tape.
- Text: ASCII (7 bits), Unicode/UTF-8. Images: bit map (pixels, RGB 24 bits) or vector. Sound: sampling (CD: 44 100 samples/s, 16 bits, stereo), MIDI.
- Binary: powers of 2; fractions with radix point.
- Two's complement: sign bit; negate by copying to the first 1 and complementing the rest; 8 bits: −128 to +127; overflow when same-sign inputs give opposite-sign result. Excess-8 for 4 bits.
- Floating point (8-bit teaching format): sign | 3-bit excess-4 exponent | 4-bit mantissa; normalised form; truncation (round-off) errors; 0.1 not exact.
- CPU: ALU, control unit, registers; bus; stored-program concept (von Neumann).
- Machine language: op-code + operands; RISC vs CISC; data transfer, arithmetic/logic, control.
- Machine cycle: fetch (PC → IR, PC + 2), decode, execute; clock in GHz.
- Masking: AND clears, OR sets, XOR inverts; rotate vs shift.
- I/O: controllers and ports (USB), memory-mapped I/O, DMA, handshaking, parallel vs serial, bps.
:::

# 1.13 Important Exam Questions

:::panel
1. Explain bits, Boolean operations, gates and flip-flops. Why is hexadecimal notation used?
2. Explain the organisation of main memory. What are RAM, DRAM and memory capacity units?
3. Explain mass storage systems: magnetic disks, optical discs and flash memory.
4. How are text, numeric values, images and sound represented as bit patterns?
5. Explain two's complement notation and the problem of overflow, with examples.
6. Explain floating-point notation and truncation errors, with examples.
7. Explain the CPU, the bus and the stored-program concept.
8. What is machine language? Explain the instruction categories and the format of machine instructions, with an example program.
9. Explain the machine cycle and the roles of the program counter and instruction register.
10. Explain logic operations with masking, and rotation and shift operations.
11. Explain how a computer communicates with peripheral devices: controllers, ports, DMA, handshaking, parallel and serial communication.
:::
