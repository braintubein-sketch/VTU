---
code: BCS402
subject: Microcontrollers
scheme: VTU 2022 Scheme
module: 2
title: Introduction to the ARM Instruction Set
syllabus: Introduction to the ARM Instruction Set: Data Processing Instructions, Branch Instructions, Software Interrupt Instructions, Program Status Register Instructions, Coprocessor Instructions, Loading Constants. (Text: Sloss, Symes and Wright, ARM System Developer's Guide: Chapter 3 - 3.1 to 3.6. Load-store instructions, 3.3, are included because the lab programs use them)
---

# 2.1 Overview of the ARM Instruction Set

ARM instructions process data held in **registers**; only load and store instructions access memory. Most instructions take two or three operands:

`ADD r3, r1, r2`: destination register **Rd** = r3, source registers **Rn** = r1 and **Rm** = r2, so r3 = r1 + r2.

General form: **`<instruction>{<cond>}{S} Rd, Rn, N`**. The condition code and the S suffix are optional.

:::fig Classes of ARM instructions
type: cards
cols: 4
Data processing | move, arithmetic, logical, comparison, multiply | blue
Branch | B, BL, BX, BLX | cream
Load-store | single, multiple, swap | green
Software interrupt | SWI: call an OS routine | pink
Program status register | MRS, MSR | lav
Coprocessor | CDP, MRC, MCR, LDC, STC | grey
Conditional execution | EQ, NE, GT, … on most instructions | blue
Loading constants | LDR Rd, = and ADR | cream
:::

**How examples are written:** **PRE** shows registers and memory *before* the instruction, and **POST** shows them *after* it. Hexadecimal numbers start with **0x**, binary with **0b**; the rest are decimal. `mem32[address]` is a 32-bit value in memory. In a cpsr value a capital letter means the flag is 1: in `nzCvqiFt_USER`, only C and F are 1.

# 2.2 Data Processing Instructions

Data processing instructions **manipulate data within registers**: move, arithmetic, logical, comparison and multiply instructions. Most can process one operand using the **barrel shifter**. If the **S suffix** is used, the flags in the cpsr are updated. Move and logical operations update C, N and Z: C comes from the barrel shifter, N is bit 31 of the result, and Z = 1 if the result is zero.

## 2.2.1 Move instructions

Copies N into the destination register Rd, where N is a register or an immediate value.

| Instruction | Meaning | Operation |
|---|---|---|
| MOV | Move a 32-bit value into a register | Rd = N |
| MVN | Move the NOT of the 32-bit value into a register | Rd = ~N |

:::note Example 1 (MOV and MVN)
```
PRE   r5 = 5, r7 = 8
      MOV   r7, r5            ; r7 = r5
POST  r5 = 5, r7 = 5
```
```
PRE   r0 = 0x0000000F
      MVN   r1, r0            ; r1 = NOT r0
      MVN   r2, #0            ; r2 = -1
POST  r1 = 0xFFFFFFF0, r2 = 0xFFFFFFFF
```
:::

## 2.2.2 Barrel shifter

The second operand N can be more than a register or an immediate value: it can be a register Rm that is **shifted by the barrel shifter before it reaches the ALU**. This powerful feature lets one instruction multiply or divide by a power of two, build constants and process packed data without an extra cycle (for a shift by an immediate value).

:::fig Barrel shifter and ALU
type: draw
size: 460 134
text 130 122 "Rn" center bold
text 290 122 "Rm" center bold
arrow 130 118 130 58 navy
arrow 290 118 290 106 navy
poly 235 80 345 80 345 106 235 106 fill=pink thin
text 290 90 "Barrel shifter" center bold
pline 290 80 290 70 thin
arrow 290 70 290 58 navy
text 298 67 "N (result of the shifter)" size=6.4
poly 90 58 330 58 280 28 140 28 fill=green thin
text 210 40 "Arithmetic logic unit (ALU)" center bold
arrow 210 28 210 16 navy
text 210 5 "Rd" center bold
text 122 88 "no pre-processing" right size=6.4 italic
text 353 90 "LSL, LSR, ASR, ROR, RRX" size=6.4
:::

| Mnemonic | Description | Shift | Result | Shift amount |
|---|---|---|---|---|
| LSL | Logical shift left | x LSL y | x << y | #0 to 31 or Rs |
| LSR | Logical shift right | x LSR y | (unsigned) x >> y | #1 to 32 or Rs |
| ASR | Arithmetic shift right | x ASR y | (signed) x >> y | #1 to 32 or Rs |
| ROR | Rotate right | x ROR y | ((unsigned) x >> y) or (x << (32 − y)) | #1 to 31 or Rs |
| RRX | Rotate right extended | x RRX | (C flag << 31) or ((unsigned) x >> 1) | none (always 1) |

:::fig The five barrel shifter operations
type: draw
size: 460 150
text 10 134 "LSL" bold
poly 62 128 82 128 82 142 62 142 fill=cream thin
text 72 132 "C" center
poly 100 128 330 128 330 142 100 142 fill=blue thin
text 215 132 "register" center size=6.4
arrow 100 135 82 135 thin
arrow 350 135 330 135 thin
text 354 132 "0"
text 10 106 "LSR" bold
text 86 104 "0"
arrow 92 107 110 107 thin
poly 110 100 340 100 340 114 110 114 fill=blue thin
text 225 104 "register" center size=6.4
arrow 340 107 358 107 thin
poly 358 100 378 100 378 114 358 114 fill=cream thin
text 368 104 "C" center
text 10 78 "ASR" bold
poly 110 72 340 72 340 86 110 86 fill=blue thin
text 225 76 "register" center size=6.4
line 128 72 128 86 thin
text 119 76 "31" center size=6
pline 119 86 119 92 98 92 98 79 thin
arrow 98 79 110 79 thin
text 92 76 "sign bit" right size=6.2
arrow 340 79 358 79 thin
poly 358 72 378 72 378 86 358 86 fill=cream thin
text 368 76 "C" center
text 10 48 "ROR" bold
poly 110 42 340 42 340 56 110 56 fill=blue thin
text 225 46 "register" center size=6.4
arrow 340 49 358 49 thin
poly 358 42 378 42 378 56 358 56 fill=cream thin
text 368 46 "C" center
pline 348 49 348 62 100 62 100 49 thin
arrow 100 49 110 49 thin
text 10 16 "RRX" bold
poly 110 10 340 10 340 24 110 24 fill=blue thin
text 225 14 "register" center size=6.4
arrow 340 17 358 17 thin
poly 358 10 378 10 378 24 358 24 fill=cream thin
text 368 14 "C" center
pline 378 17 390 17 390 32 100 32 100 17 thin
arrow 100 17 110 17 thin
:::

:::note Example 2 (LSL: multiply by 4)
```
PRE   r5 = 5, r7 = 8
      MOV   r7, r5, LSL #2    ; r7 = r5 * 4 = (r5 << 2)
POST  r5 = 5, r7 = 20
```
Shifting left by n multiplies by 2^{n}.
:::

:::note Example 3 (MOVS with a shift updates C)
```
PRE   cpsr = nzcvqiFt_USER, r0 = 0, r1 = 0x80000004
      MOVS  r0, r1, LSL #1
POST  cpsr = nzCvqiFt_USER, r0 = 0x00000008, r1 = 0x80000004
```
Bit 31 of r1 is 1 and is shifted out into the **C flag**. The result is not negative and not zero, so N = 0, Z = 0.
:::

:::note Example 4 (all shifts applied to one value)
Let r1 = 0x800000F1 (negative as a signed number) and C = 1.
```
PRE   r1 = 0x800000F1, flags = C
      MOV   r2, r1, LSL #4    ; low 4 bits filled with 0
      MOV   r3, r1, LSR #4    ; high 4 bits filled with 0
      MOV   r4, r1, ASR #4    ; high 4 bits filled with the sign bit 1
      MOV   r5, r1, ROR #4    ; low hex digit 1 moves to the top
      MOV   r6, r1, RRX       ; C enters at bit 31
POST  r2 = 0x00000F10, r3 = 0x0800000F
POST  r4 = 0xF800000F, r5 = 0x1800000F, r6 = 0xC0000078
```
:::

## 2.2.3 Arithmetic instructions

These implement **addition and subtraction of 32-bit signed and unsigned values**. Syntax: `<instruction>{<cond>}{S} Rd, Rn, N`.

| Instruction | Meaning | Operation |
|---|---|---|
| ADD | Add two 32-bit values | Rd = Rn + N |
| ADC | Add two values and carry | Rd = Rn + N + carry |
| SUB | Subtract two values | Rd = Rn − N |
| SBC | Subtract with carry | Rd = Rn − N − !(carry flag) |
| RSB | Reverse subtract | Rd = N − Rn |
| RSC | Reverse subtract with carry | Rd = N − Rn − !(carry flag) |

:::note Example 5 (SUB, RSB and SUBS)
```
PRE   r1 = 9, r2 = 4
      SUB   r0, r1, r2        ; r0 = 9 - 4
      RSB   r3, r1, #0        ; r3 = 0 - r1 = -r1 (negate)
POST  r0 = 5, r3 = 0xFFFFFFF7
```
```
PRE   cpsr = nzcvqiFt_USER, r1 = 1
      SUBS  r1, r1, #1        ; used for decreasing loop counters
POST  cpsr = nZCvqiFt_USER, r1 = 0
```
The result is zero, so Z = 1. There was no borrow, so C = 1.
:::

:::note Example 6 (64-bit addition with ADDS and ADC)
Add 0x00000001_F0000000 (in r1:r0) and 0x00000002_20000000 (in r3:r2).
```
PRE   r0 = 0xF0000000, r1 = 1, r2 = 0x20000000, r3 = 2
      ADDS  r4, r0, r2        ; low words, sets C
      ADC   r5, r1, r3        ; high words + C
POST  r4 = 0x10000000, r5 = 4
```
Sum = **0x00000004_10000000**. The low addition overflows 32 bits, so C = 1 and is added by ADC. For 64-bit subtraction use **SUBS** and then **SBC**.
:::

**Barrel shifter with arithmetic:** the shifted second operand makes multiplication by constants very quick.

:::note Example 7 (multiply without MUL)
```
PRE   r1 = 5
      ADD   r0, r1, r1, LSL #1    ; r0 = r1 + 2*r1 = 3*r1
      ADD   r2, r1, r1, LSL #3    ; r2 = 9*r1
      RSB   r3, r1, r1, LSL #3    ; r3 = 8*r1 - r1 = 7*r1
      MOV   r4, r0, LSL #1        ; r4 = 6*r1
POST  r0 = 15, r2 = 45, r3 = 35, r4 = 30
```
:::

## 2.2.4 Logical instructions

These perform **bitwise** logical operations on two source registers. Syntax: `<instruction>{<cond>}{S} Rd, Rn, N`.

| Instruction | Meaning | Operation | Typical use |
|---|---|---|---|
| AND | Logical bitwise AND | Rd = Rn & N | Mask (keep) bits |
| ORR | Logical bitwise OR | Rd = Rn or N | Set bits |
| EOR | Logical exclusive OR | Rd = Rn ^ N | Toggle bits |
| BIC | Logical bit clear (AND NOT) | Rd = Rn & ~N | Clear bits |

:::note Example 8 (logical operations)
```
PRE   r1 = 0x00001234, r2 = 0x00000FF0
      AND   r3, r1, r2        ; keep bits 4 to 11
      ORR   r4, r1, r2        ; set bits 4 to 11
      EOR   r5, r1, r2        ; invert bits 4 to 11
      BIC   r6, r1, r2        ; clear bits 4 to 11
POST  r3 = 0x00000230, r4 = 0x00001FF4, r5 = 0x00001DC4, r6 = 0x00001004
```
BIC is very useful for clearing status bits; it is often used to change the interrupt masks in the cpsr.
:::

## 2.2.5 Comparison instructions

These **compare or test a register with a 32-bit value**. They update the cpsr flags (N, Z, C, V) but **do not affect other registers**. No S suffix is needed. Syntax: `<instruction>{<cond>} Rn, N`.

| Instruction | Meaning | Flags set on | Use |
|---|---|---|---|
| CMP | Compare | Rn − N | Compare two numbers |
| CMN | Compare negated | Rn + N | Compare with −N |
| TST | Test bits | Rn & N | Check whether a bit is set |
| TEQ | Test for equality | Rn ^ N | Equality without changing C or V |

:::note Example 9 (comparison)
```
PRE   cpsr = nzcvqiFt_USER, r0 = 4, r9 = 4
      CMP   r0, r9
POST  cpsr = nZCvqiFt_USER, r0 = 4, r9 = 4
```
CMP is a subtraction whose result is thrown away. In the same way TST is an AND and TEQ is an exclusive OR with the result discarded.
```
PRE   r0 = 0x0A, flags = nzcv
      TST   r0, #0x04         ; is bit 2 set?
POST  r0 = 0x0A, flags = nZ
```
Z = 1 means that the tested bit is 0.
:::

## 2.2.6 Multiply instructions

They multiply a pair of registers and, for some, **accumulate** the result with another register. Long multiplies give a **64-bit** result in a pair of registers, RdHi and RdLo.

| Instruction | Syntax | Operation |
|---|---|---|
| MUL | `MUL{cond}{S} Rd, Rm, Rs` | Rd = Rm × Rs |
| MLA | `MLA{cond}{S} Rd, Rm, Rs, Rn` | Rd = (Rm × Rs) + Rn |
| UMULL | `UMULL RdLo, RdHi, Rm, Rs` | [RdHi, RdLo] = Rm × Rs (unsigned) |
| UMLAL | `UMLAL RdLo, RdHi, Rm, Rs` | [RdHi, RdLo] = [RdHi, RdLo] + Rm × Rs (unsigned) |
| SMULL | `SMULL RdLo, RdHi, Rm, Rs` | [RdHi, RdLo] = Rm × Rs (signed) |
| SMLAL | `SMLAL RdLo, RdHi, Rm, Rs` | [RdHi, RdLo] = [RdHi, RdLo] + Rm × Rs (signed) |

:::note Example 10 (multiply)
```
PRE   r1 = 6, r2 = 7, r3 = 100
      MUL   r0, r1, r2        ; r0 = 42
      MLA   r4, r1, r2, r3    ; r4 = 42 + 100
POST  r0 = 42, r4 = 142
```
```
PRE   r2 = 0xF0000002, r3 = 2
      UMULL r0, r1, r2, r3    ; [r1,r0] = r2 * r3
      SMULL r4, r5, r2, r3    ; signed: r2 is negative
POST  r0 = 0xE0000004, r1 = 1, r4 = 0xE0000004, r5 = 0xFFFFFFFF
```
The unsigned product is 0x00000001_E0000004. The signed product has a negative high word.
:::

**Rules:** on ARM7 to ARM9 cores Rd and Rm should not be the same register in MUL and MLA; the operands must be registers (no immediate value and no shift); the number of cycles depends on the value in Rs.

# 2.3 Branch Instructions

A branch instruction **changes the flow of execution** or calls a routine. It lets programs have subroutines, if-then-else structures and loops. It forces the **pc** to point to a new address.

| Instruction | Syntax | Operation |
|---|---|---|
| B | `B{cond} label` | pc = label |
| BL | `BL{cond} label` | pc = label; lr = address of the next instruction after BL |
| BX | `BX{cond} Rm` | pc = Rm & 0xFFFFFFFE; T = Rm & 1 |
| BLX | `BLX{cond} label` or `Rm` | As BL, with a change of state. Label: T = 1; Rm: T = Rm & 1 |

- **label** is stored in the instruction as a signed **pc-relative offset** and must be within approximately **32 MB** of the branch.
- **T** is the Thumb bit of the cpsr. When an instruction sets T, the core switches to Thumb state.

:::note Example 11 (forward and backward branch)
```
        B     forward           ; unconditional: skips three instructions
        ADD   r1, r2, #4
        ADD   r0, r6, #2
        ADD   r3, r7, #4
forward SUB   r1, r2, #4
```
```
        MOV   r2, #3
back    ADD   r1, r1, #5
        SUBS  r2, r2, #1
        BNE   back              ; loop until r2 = 0
```
The forward branch jumps straight to SUB, so the three ADD instructions are not executed and r0 and r3 do not change. The backward branch repeats its loop 3 times, so 15 is added to r1.
:::

**Branch with link (BL)** is used to call a subroutine: it is like B but overwrites **lr** with the return address. To return, copy lr to the pc.

```
        BL    square            ; call: lr = address of the next instruction
        MOV   r2, r0            ; execution resumes here
STOP    B     STOP

square  MUL   r1, r0, r0        ; subroutine: r0 = r0 * r0
        MOV   r0, r1
        MOV   pc, lr            ; return
```

**BX and BLX** are the third kind of branch: BX uses an absolute address in Rm and is mainly used to branch **to and from Thumb code**; the T bit is updated by bit 0 of Rm. BLX does the same and also sets lr.

# 2.4 Load-Store Instructions

They **transfer data between memory and registers**. There are three types: single-register transfer, multiple-register transfer and swap.

## 2.4.1 Single-register transfer

| Instruction | Loads or stores | Instruction | Loads |
|---|---|---|---|
| LDR | Word into a register | LDRH | Halfword (zero extended) |
| STR | Word from a register | LDRSB | Signed byte (sign extended) |
| LDRB / STRB | Byte | LDRSH | Signed halfword (sign extended) |
| STRH | Stores a halfword | | |

Data must be loaded from an address that is a **multiple of its size**: a word from an address divisible by 4, a halfword from one divisible by 2.

**Addressing (index) methods:** the address is formed from a **base register** and an **offset** (an immediate value, a register or a scaled register).

| Index method | Data at | Base register afterwards | Example |
|---|---|---|---|
| Preindex with writeback | base + offset | base + offset | `LDR r0, [r1, #4]!` |
| Preindex | base + offset | not updated | `LDR r0, [r1, #4]` |
| Postindex | base | base + offset | `LDR r0, [r1], #4` |

:::note Example 12 (the three index methods)
In each case, before the instruction: r1 = 0x9000, mem32[0x9000] = 0x01010101 and mem32[0x9004] = 0x02020202.
```
      LDR   r0, [r1, #4]!     ; preindexing with writeback
POST  r0 = 0x02020202, r1 = 0x00009004
```
```
      LDR   r0, [r1, #4]      ; preindexing
POST  r0 = 0x02020202, r1 = 0x00009000
```
```
      LDR   r0, [r1], #4      ; postindexing
POST  r0 = 0x01010101, r1 = 0x00009004
```
Preindex is useful to access an element of a data structure; preindex with writeback and postindex are useful to step through an array.
:::

## 2.4.2 Multiple-register transfer

**LDM** and **STM** transfer several registers with one instruction: `LDM{cond}<mode> Rn{!}, {registers}`. They are efficient for moving **blocks of memory** and for saving registers on a **stack**. They can increase **interrupt latency**, because an instruction being executed is completed before the interrupt is taken.

| Mode | Description | Start address | End address | Rn! |
|---|---|---|---|---|
| IA | Increment after | Rn | Rn + 4N − 4 | Rn + 4N |
| IB | Increment before | Rn + 4 | Rn + 4N | Rn + 4N |
| DA | Decrement after | Rn − 4N + 4 | Rn | Rn − 4N |
| DB | Decrement before | Rn − 4N | Rn − 4 | Rn − 4N |

N is the number of registers. The **lowest-numbered register always uses the lowest address**.

:::note Example 13 (LDMIA)
```
PRE   r0 = 0x00009010, mem32[0x9010] = 1, mem32[0x9014] = 2, mem32[0x9018] = 3
      LDMIA r0!, {r1-r3}
POST  r0 = 0x0000901C, r1 = 1, r2 = 2, r3 = 3
```
Block copy, 32 bytes at a time (r9 = source, r10 = destination, r11 = end of the source):
```
loop    LDMIA r9!, {r0-r7}      ; load 32 bytes and update the source
        STMIA r10!, {r0-r7}     ; store 32 bytes and update the destination
        CMP   r9, r11
        BNE   loop
```
:::

**Stack operations:** ARM uses LDM for **pop** and STM for **push**. A stack is **ascending (A)** (grows towards higher addresses) or **descending (D)**, and **full (F)** (sp points to the last used location) or **empty (E)** (sp points to the first unused location). The ARM-Thumb procedure call standard uses the **full descending** stack: push = **STMFD** (= STMDB), pop = **LDMFD** (= LDMIA).

| Stack type | Pop | = LDM | Push | = STM |
|---|---|---|---|---|
| FA full ascending | LDMFA | LDMDA | STMFA | STMIB |
| FD full descending | LDMFD | LDMIA | STMFD | STMDB |
| EA empty ascending | LDMEA | LDMDB | STMEA | STMIA |
| ED empty descending | LDMED | LDMIB | STMED | STMDA |

:::note Example 14 (push on a full descending stack)
```
PRE   r1 = 0x00000002, r4 = 0x00000003, sp = 0x00080014
      STMFD sp!, {r1, r4}
POST  sp = 0x0008000C, mem32[0x8000C] = 0x00000002, mem32[0x80010] = 0x00000003
```
sp decreases by 8 and now points to the last value pushed.
:::

## 2.4.3 Swap instruction

**SWP** swaps the contents of memory with a register: `SWP{B}{cond} Rd, Rm, [Rn]` does tmp = mem32[Rn]; mem32[Rn] = Rm; Rd = tmp. It is an **atomic** operation: it reads and writes a location in one bus operation, and cannot be interrupted. It is used to implement **semaphores and mutual exclusion** in an operating system.

:::note Example 15 (SWP and a semaphore)
```
PRE   mem32[0x9000] = 0x12345678, r0 = 0, r1 = 0x11112222, r2 = 0x00009000
      SWP   r0, r1, [r2]
POST  mem32[0x9000] = 0x11112222, r0 = 0x12345678
```
```
spin    LDR   r1, =SEMA         ; r1 = address of the semaphore
        MOV   r2, #1
        SWP   r3, r2, [r1]      ; hold the bus until complete
        CMP   r3, #1            ; was it already taken?
        BEQ   spin              ; yes: try again
        AREA  D, DATA, READWRITE
SEMA    DCD   0                 ; 0 = free, 1 = in use
```
:::

# 2.5 Software Interrupt Instruction

A **software interrupt instruction (SWI)** causes a **software interrupt exception**, which lets an application **call operating system routines**.

Syntax: `SWI{cond} SWI_number`

When the processor executes an SWI, it:

- saves the return address: **lr_svc = address of the instruction following the SWI**;
- saves the status: **spsr_svc = cpsr**;
- sets **pc = vectors + 0x8**;
- changes the mode: **cpsr mode = SVC**, and masks IRQ (**I = 1**).

Because the mode becomes supervisor, the OS routine runs in a **privileged** mode. Each SWI instruction has an associated **SWI number** that represents a particular function call or feature.

:::note Example 16 (executing an SWI)
```
PRE   cpsr = nzcVqift_USER, pc = 0x00008000, lr = 0x003FFFFF, r0 = 0x12
      SWI   0x123456
POST  cpsr = nzcVqIft_SVC, spsr = nzcVqift_USER, pc = 0x00000008, lr = 0x00008004, r0 = 0x12
```
Registers r0 to r3 are used to **pass parameters**: here r0 = 0x12. The return value is also passed back in registers.
:::

**The SWI handler** needs the SWI number to decide which routine to run. In ARM state the number is in the **lower 24 bits** of the SWI instruction itself, so the handler reads the instruction at **lr − 4**:

SWI_number = <SWI instruction> AND NOT(0xFF000000)

```
SWI_handler
        STMFD sp!, {r0-r12, lr}       ; store registers r0-r12 and the link register
        LDR   r10, [lr, #-4]          ; read the SWI instruction
        BIC   r10, r10, #0xFF000000   ; mask off the top 8 bits: r10 = SWI number
        BL    service_routine         ; r10 selects the routine
        LDMFD sp!, {r0-r12, pc}^      ; restore and return; ^ copies spsr to cpsr
```

service_routine uses r10 to choose the code for that SWI number. The **^** with pc in the list restores the cpsr from the spsr, so the processor returns to user mode.

# 2.6 Program Status Register Instructions

Two instructions directly control a program status register (**psr**):

- **MRS** transfers the contents of cpsr or spsr **into a register**.
- **MSR** transfers the contents of a register (or an immediate value) **into cpsr or spsr**.

Together they are used to read and write the cpsr and spsr.

| Instruction | Syntax | Operation |
|---|---|---|
| MRS | `MRS{cond} Rd, <cpsr or spsr>` | Rd = psr |
| MSR | `MSR{cond} <cpsr or spsr>_<fields>, Rm` | psr[field] = Rm |
| MSR | `MSR{cond} <cpsr or spsr>_<fields>, #immediate` | psr[field] = immediate |

The **fields** can be any combination of **control (c), extension (x), status (s) and flags (f)**. Each is one byte of the psr.

:::fig psr byte fields
type: draw
size: 460 66
poly 10 26 120 26 120 48 10 48 fill=blue thin
text 65 34 "Flags [31:24]  f" center bold size=6.8
poly 120 26 230 26 230 48 120 48 fill=grey thin
text 175 34 "Status [23:16]  s" center size=6.8
poly 230 26 340 26 340 48 230 48 fill=grey thin
text 285 34 "Extension [15:8]  x" center size=6.8
poly 340 26 450 26 450 48 340 48 fill=green thin
text 395 34 "Control [7:0]  c" center bold size=6.8
text 65 12 "N Z C V Q" center size=6.6
text 395 12 "I F T mode" center size=6.6
:::

:::note Example 17 (enabling IRQ interrupts)
The processor is in SVC mode with IRQ masked. Clear bit 7 (I) of the cpsr:
```
PRE   cpsr = nzcvqIFt_SVC
      MRS   r1, cpsr          ; copy cpsr into r1
      BIC   r1, r1, #0x80     ; 0b10000000: clear bit 7
      MSR   cpsr_c, r1        ; write back the control field only
POST  cpsr = nzcvqiFt_SVC
```
This read-modify-write sequence leaves all the other settings unchanged. To **disable** IRQ, use `ORR r1, r1, #0x80` in place of BIC.
:::

In **user mode** the program can read all cpsr bits, but can update only the **condition flag field f**.

# 2.7 Coprocessor Instructions

Coprocessor instructions **extend the instruction set**. A coprocessor can provide additional computation, or control the memory subsystem including caches and memory management. They are used only by cores with a coprocessor.

| Instruction | Syntax | Operation |
|---|---|---|
| CDP | `CDP{cond} cp, opcode1, Cd, Cn, Cm{, opcode2}` | Coprocessor **data processing**: an operation inside the coprocessor |
| MRC, MCR | `<MRC or MCR>{cond} cp, opcode1, Rd, Cn, Cm{, opcode2}` | Coprocessor **register transfer**: MRC moves coprocessor to ARM register; MCR moves ARM register to coprocessor |
| LDC, STC | `<LDC or STC>{cond} cp, Cd, addressing` | Coprocessor **memory transfer**: load and store blocks between coprocessor and memory |

**cp** is the coprocessor number, p0 to p15. The **opcode** fields describe the operation. **Cn, Cm and Cd** are registers within the coprocessor. Coprocessor 15 (**CP15**) is reserved for system control: memory management, write buffer control, cache control and identification registers.

:::note Example 18 (reading a CP15 register)
Read the **processor identity register** (primary register c0) into the ARM register r10:
```
      MRC   p15, 0, r10, c0, c0, 0     ; r10 = CP15 register c0
```
r10 then holds the processor ID, which gives the implementer, architecture and part number of the core.
:::

**CP15 register notation: `CP15:cX:cY:Z`.** The first term, CP15, is the coprocessor number. **cX** is the primary register, 0 to 15 (field Cn). **cY** is the secondary register (field Cm). **Z** is opcode2, and opcode1 is written before it as **w** if it is not zero. For example, the control register is CP15:c1:c0:0:

```
      MRC   p15, 0, r1, c1, c0, 0      ; read the control register c1
      ORR   r1, r1, #0x4               ; set bit 2: enable the data cache
      MCR   p15, 0, r1, c1, c0, 0      ; write it back
```

# 2.8 Loading Constants

No ARM instruction can move an arbitrary 32-bit constant into a register: an instruction is itself only 32 bits long. The immediate operand of MOV is only an **8-bit value rotated right by an even number of bits** (0, 2, 4, …, 30). To help the programmer, there are two **pseudo-instructions**:

| Pseudo-instruction | Syntax | Operation |
|---|---|---|
| LDR | `LDR Rd, =constant` | Rd = 32-bit constant |
| ADR | `ADR Rd, label` | Rd = 32-bit relative address |

- **LDR Rd, =constant:** the assembler uses **MOV or MVN** if the constant can be built that way. Otherwise it places the constant in memory near the code, in a **literal pool**, and generates a **pc-relative LDR** instruction.
- **ADR Rd, label** writes a relative address into a register, using a pc-relative ADD or SUB instruction.

| Pseudo-instruction | Actual instruction |
|---|---|
| `LDR r0, =0xFF` | `MOV r0, #0xFF` |
| `LDR r0, =0x55555555` | `LDR r0, [pc, #offset_12]` |

:::note Example 19 (two ways of loading 0xFF00FFFF)
```
      LDR   r0, constant_number   ; pc-relative load from memory
STOP  B     STOP
constant_number
      DCD   0xFF00FFFF
```
This loads the constant from memory. A quicker way uses one MVN, because NOT 0xFF00FFFF = 0x00FF0000 is a valid immediate value:
```
      MVN   r1, #0x00ff0000
POST  r1 = 0xFF00FFFF
```
Avoiding memory accesses is better where memory is slow, but the result depends on the constant and the memory system. `LDR Rd, =` lets the assembler choose.
:::

:::note Example 20 (is it a valid MOV immediate?)
| Constant | Valid | Reason |
|---|---|---|
| 0xFF | Yes | 8 bits, rotation 0 |
| 0x104 | Yes | 0x41 × 4: 0x41 rotated right by 30 |
| 0x3FC00 | Yes | 0xFF shifted left by 10 (even) |
| 0x102 | No | 0x81 shifted left by 1: an odd rotation |
| 0xFF1 | No | Needs 12 significant bits |
| 0xFFFFFFFF | No for MOV | Use `MVN r0, #0` |
:::

# 2.9 Conditional Execution and the C-to-ARM Idea

Most ARM instructions are **conditionally executed**: the instruction runs only if the flags pass the test. This reduces branches and the pipeline flushes they cause, and improves code density. By default the condition is AL.

:::note Example 21 (greatest common divisor)
C code: `while (a != b) { if (a > b) a -= b; else b -= a; }` with a in r1 and b in r2.
**With branches (7 instructions):**
```
gcd     CMP   r1, r2
        BEQ   complete
        BLT   lessthan
        SUB   r1, r1, r2
        B     gcd
lessthan
        SUB   r2, r2, r1
        B     gcd
complete                         ; r1 = r2 = GCD
```
**With conditional execution (4 instructions):**
```
gcd     CMP   r1, r2
        SUBGT r1, r1, r2
        SUBLT r2, r2, r1
        BNE   gcd
```
Trace for r1 = 84, r2 = 36: (84, 36) → (48, 36) → (12, 36) → (12, 24) → (12, 12). The GCD is **12**.
:::

# 2.10 Lab Programs

## 2.10.1 Program 2: data transfer, arithmetic and logical operations

```
        AREA   PROG2, CODE, READONLY
        ENTRY
        LDR    r0, =VALUE1       ; data transfer
        LDR    r1, [r0]          ; r1 = 0x0000000C
        LDR    r2, [r0, #4]      ; r2 = 0x00000005
        LDR    r3, =RESULT
        ADD    r4, r1, r2        ; arithmetic: 12 + 5 = 17
        STR    r4, [r3], #4
        SUB    r4, r1, r2        ; 12 - 5 = 7
        STR    r4, [r3], #4
        MUL    r4, r1, r2        ; 12 * 5 = 60
        STR    r4, [r3], #4
        AND    r4, r1, r2        ; logical: 1100 AND 0101 = 0100
        STR    r4, [r3], #4
        ORR    r4, r1, r2        ; 1101
        STR    r4, [r3], #4
        EOR    r4, r1, r2        ; 1001
        STR    r4, [r3], #4
STOP    B      STOP
VALUE1  DCD    0x0000000C, 0x00000005
        AREA   DATA1, DATA, READWRITE
RESULT  SPACE  24
        END
```

**Result in memory:** 0x11, 0x07, 0x3C, 0x04, 0x0D, 0x09.

## 2.10.2 Program 3: multiply two 16-bit binary numbers

```
        AREA   MULTIPLY, CODE, READONLY
        ENTRY
        LDR    r0, =NUM1
        LDRH   r1, [r0]          ; r1 = first 16-bit number
        LDR    r0, =NUM2
        LDRH   r2, [r0]          ; r2 = second 16-bit number
        MUL    r3, r1, r2        ; the product fits in 32 bits
        LDR    r4, =RESULT
        STR    r3, [r4]
STOP    B      STOP
NUM1    DCW    0x1234
NUM2    DCW    0x5678
        AREA   DATA1, DATA, READWRITE
RESULT  DCD    0
        END
```

**Result:** 0x1234 × 0x5678 = 4660 × 22136 = 103153760 = **0x06260060**. The largest product, 0xFFFF × 0xFFFF = 0xFFFE0001, also fits in 32 bits, so MUL is enough.

## 2.10.3 Program 4: sum of the first 10 integer numbers

```
        AREA   SUMTEN, CODE, READONLY
        ENTRY
        MOV    r1, #10           ; counter = 10
        MOV    r0, #0            ; sum = 0
LOOP    ADD    r0, r0, r1        ; sum = sum + counter
        SUBS   r1, r1, #1        ; counter - 1, update the flags
        BNE    LOOP              ; repeat until the counter is 0
        LDR    r2, =RESULT
        STR    r0, [r2]
STOP    B      STOP
        AREA   DATA1, DATA, READWRITE
RESULT  DCD    0
        END
```

**Result:** 10 + 9 + … + 1 = **55 = 0x37**.

## 2.10.4 Program 5: largest number in an array of 32 numbers

```
        AREA   LARGEST, CODE, READONLY
        ENTRY
        MOV    r5, #31           ; 31 comparisons for 32 numbers
        LDR    r1, =ARRAY
        LDR    r2, [r1], #4      ; r2 = largest so far = first number
LOOP    LDR    r4, [r1], #4      ; next number
        CMP    r2, r4
        MOVLO  r2, r4            ; if r2 < r4 (unsigned) then r2 = r4
        SUBS   r5, r5, #1
        BNE    LOOP
        LDR    r4, =RESULT
        STR    r2, [r4]
STOP    B      STOP
ARRAY   DCD    45, 12, 7, 99, 23, 56, 81, 34, 5, 67, 90, 11, 28, 73, 49, 60
        DCD    17, 88, 3, 120, 41, 65, 9, 77, 52, 38, 101, 26, 14, 70, 33, 2
        AREA   DATA1, DATA, READWRITE
RESULT  DCD    0
        END
```

**Result:** largest = **120 = 0x78**. For the **smallest** number, change `MOVLO` to **`MOVHI`**: the result is **2**. For signed numbers use MOVLT and MOVGT.

## 2.10.5 Program 6: count the ones and zeros in two consecutive memory locations

```
        AREA   ONEZERO, CODE, READONLY
        ENTRY
        MOV    r2, #0            ; count of ones
        MOV    r3, #0            ; count of zeros
        MOV    r7, #2            ; two words to process
        LDR    r6, =VALUE
NEXT    MOV    r1, #32           ; 32 bits in each word
        LDR    r0, [r6], #4
BITS    MOVS   r0, r0, ROR #1    ; the lowest bit goes into the C flag
        ADDHI  r2, r2, #1        ; C = 1 and result not zero: a one
        ADDLS  r3, r3, #1        ; otherwise: a zero
        SUBS   r1, r1, #1
        BNE    BITS
        SUBS   r7, r7, #1
        BNE    NEXT
        LDR    r4, =RESULT
        STR    r2, [r4], #4      ; ones
        STR    r3, [r4]          ; zeros
STOP    B      STOP
VALUE   DCD    0x0000000F, 0xA5A5A5A5
        AREA   DATA1, DATA, READWRITE
RESULT  DCD    0, 0
        END
```

**Result:** 0x0000000F has 4 ones and 0xA5A5A5A5 has 16, so ones = **20** (0x14) and zeros = 64 − 20 = **44** (0x2C). The rotation brings each bit in turn to the C flag; after 32 rotations the word is unchanged.

# 2.11 More Worked Programs

:::note Example 22 (factorial of 5)
```
        MOV    r0, #5            ; n = 5
        MOV    r1, #1            ; result = 1
FACT    CMP    r0, #1
        MULHI  r2, r0, r1        ; r2 = n * result
        MOVHI  r1, r2
        SUBHI  r0, r0, #1
        BHI    FACT
```
Result: r1 = **120 = 0x78**.
:::

:::note Example 23 (sum of an array using a subroutine and the stack)
```
        LDR    r0, =TABLE        ; pointer to the data
        MOV    r1, #5            ; number of elements
        BL     SUM
STOP    B      STOP              ; the result is in r0

SUM     STMFD  sp!, {r4, lr}     ; save the registers used
        MOV    r2, #0
NEXT    LDR    r4, [r0], #4
        ADD    r2, r2, r4
        SUBS   r1, r1, #1
        BNE    NEXT
        MOV    r0, r2
        LDMFD  sp!, {r4, pc}     ; restore and return
TABLE   DCD    10, 20, 30, 40, 50
```
Result: r0 = **150**.
:::

# 2.12 Practice (with answers)

:::panel
1. **r1 = 10. Find r0 after ADD r0, r1, r1, LSL #2.** r0 = 10 + 40 = **50**: multiplication by 5.
2. **r1 = 0xFFFFFFF0 (−16). Find r1 ASR #2 and r1 LSR #2.** ASR gives 0xFFFFFFFC (**−4**); LSR gives **0x3FFFFFFC**.
3. **r0 = 0x0000005A. Clear the low 4 bits.** `BIC r0, r0, #0x0F` gives **0x50**.
4. **sp = 0x9000. Find sp after STMFD sp!, {r0-r3, lr}.** 5 registers × 4 = 20 bytes, so sp = 0x9000 − 0x14 = **0x8FEC**.
5. **Which instruction makes r0 = 15 × r1 in one step?** `RSB r0, r1, r1, LSL #4` (16 r1 − r1).
6. **An SWI is at address 0x8010. What is lr_svc, and where is the SWI number?** lr_svc = **0x8014**; the number is in the low 24 bits of the word at **lr − 4** = 0x8010.
7. **CMP r0, r1 with r0 = 3, r1 = 7. Do the instructions with suffix LT and LO execute?** Flags are N = 1, C = 0, V = 0, so **both** execute.
8. **Can MOV r0, #0x1F800 be assembled?** 0x1F800 = 0x7E × 2^{10}, an 8-bit value with an even shift, so **yes**.
:::

# Quick Revision

:::panel
- Data processing: MOV MVN; ADD ADC SUB SBC RSB RSC; AND ORR EOR BIC; CMP CMN TST TEQ; MUL MLA and long multiplies.
- S suffix updates the flags; comparisons always update them and store no result.
- Barrel shifter: LSL, LSR, ASR, ROR, RRX on the second operand, before the ALU.
- B jumps; BL also saves the return address in lr; BX and BLX can change to Thumb state.
- Index methods: [Rn, #x]! preindex with writeback, [Rn, #x] preindex, [Rn], #x postindex.
- LDM/STM modes IA, IB, DA, DB. Full descending stack: STMFD to push, LDMFD to pop. SWP is atomic.
- SWI: lr_svc, spsr_svc, pc = vectors + 8, SVC mode, I = 1. SWI number = instruction AND NOT 0xFF000000.
- MRS reads a psr, MSR writes it; fields f, s, x, c. BIC #0x80 enables IRQ, ORR #0x80 disables it.
- Coprocessor: CDP, MRC, MCR, LDC, STC. CP15 is system control.
- LDR Rd, =constant uses MOV, MVN or a literal pool; ADR gives a relative address.
:::

# 2.13 Important Exam Questions

:::panel
1. Explain the barrel shifter with a diagram. Describe LSL, LSR, ASR, ROR and RRX with examples.
2. Explain the MOV and MVN instructions, and the arithmetic instructions, with PRE and POST conditions.
3. Explain the logical and comparison instructions of ARM with examples.
4. Explain the multiply and long multiply instructions with syntax and examples.
5. Explain the branch instructions B, BL, BX and BLX with an example of a forward and a backward branch.
6. Explain the single-register load-store addressing modes with examples.
7. Explain multiple-register transfer. What are the stack operations and the four types of stack?
8. What is SWI? Explain with an example what happens when it executes. How does the handler find the SWI number?
9. Explain MRS and MSR. Write the code to enable and disable IRQ interrupts.
10. Explain the coprocessor instructions with syntax. Write the instruction to read the processor ID.
11. How are 32-bit constants loaded into registers? Explain LDR Rd, =constant and ADR.
12. Write an ALP to find (i) the sum of the first 10 integers, (ii) the largest of 32 numbers, (iii) the number of ones and zeros in two words.
:::
