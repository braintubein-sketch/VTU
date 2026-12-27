---
code: BCS402
subject: Microcontrollers
scheme: VTU 2022 Scheme
module: 4
title: Exception and Interrupt Handling, and Firmware
syllabus: Exception and Interrupt Handling: Exception handling, ARM processor exceptions and modes, vector table, exception priorities, link register offsets, interrupts, assigning interrupts, interrupt latency, IRQ and FIQ exceptions, basic interrupt stack design and implementation. Firmware: Firmware and bootloader, ARM firmware suite, Red Hat redboot, Example: sandstone, sandstone directory layout, sandstone code structure. (Text: Sloss, Symes and Wright, ARM System Developer's Guide: Chapter 9.1 and 9.2, Chapter 10)
---

# 4.1 Exception Handling

An **exception** is any condition that needs to **halt the normal sequential execution of instructions**. Examples: the core is reset, an instruction fetch or memory access fails, an undefined instruction is met, a software interrupt instruction is executed, or an external interrupt is raised. **Exception handling** is the method of processing these exceptions.

Most exceptions have an associated software **exception handler**: a routine that executes when the exception occurs. The handler first finds the reason for the exception and then services it, either itself or by branching to a specific service routine. **Reset** is a special case, because it is used to initialise an embedded system.

:::fig General sequence of exception handling
type: steps
cols: 4
Normal program | instructions run one after another | grey
Exception occurs | the core saves cpsr and pc, changes mode | pink
Vector table | pc = vector address; the entry branches to the handler | cream
Handler | saves registers; finds and services the cause | blue
Return | registers and cpsr are restored; pc = lr minus an offset | green
Program continues | at the correct instruction | grey
:::

# 4.2 ARM Processor Exceptions and Modes

The core enters a **particular mode** for each exception. (The mode can also be changed manually by writing to the cpsr.)

| Exception | Mode | Main purpose |
|---|---|---|
| Fast interrupt request | **FIQ** | Fast interrupt request handling |
| Interrupt request | **IRQ** | Interrupt request handling |
| SWI and Reset | **SVC** | Protected mode for operating systems |
| Prefetch abort and Data abort | **Abort** | Virtual memory and/or memory protection handling |
| Undefined instruction | **Undefined** | Software emulation of hardware coprocessors |

**User** and **System** modes are the only two modes **not entered by an exception**. To enter them the program must modify the cpsr.

When an exception causes a mode change, the core **automatically**:

- saves the **cpsr to the spsr** of the exception mode;
- saves the **pc to the lr** of the exception mode;
- sets the **cpsr to the exception mode** (and to ARM state, with IRQ masked);
- sets the **pc to the address of the exception handler** in the vector table.

:::fig Exceptions and associated modes
type: draw
size: 460 150
text 70 138 "Exception" center bold
text 360 138 "Mode" center bold
poly 10 112 130 112 130 128 10 128 fill=grey thin
text 70 117 "Reset" center
poly 10 92 130 92 130 108 10 108 fill=grey thin
text 70 97 "Software interrupt" center
poly 10 72 130 72 130 88 10 88 fill=grey thin
text 70 77 "Data abort" center
poly 10 52 130 52 130 68 10 68 fill=grey thin
text 70 57 "Prefetch abort" center
poly 10 32 130 32 130 48 10 48 fill=grey thin
text 70 37 "Undefined instruction" center
poly 10 12 130 12 130 28 10 28 fill=grey thin
text 70 17 "IRQ / FIQ" center
poly 300 102 420 102 420 122 300 122 fill=cream thin
text 360 109 "Supervisor (SVC)" center bold
poly 300 70 420 70 420 90 300 90 fill=pink thin
text 360 77 "Abort (ABT)" center bold
poly 300 38 420 38 420 58 300 58 fill=lav thin
text 360 45 "Undefined (UND)" center bold
poly 300 8 356 8 356 28 300 28 fill=blue thin
text 328 15 "IRQ" center bold
poly 364 8 420 8 420 28 364 28 fill=green thin
text 392 15 "FIQ" center bold
arrow 130 120 300 114 navy
arrow 130 100 300 108 navy
arrow 130 80 300 82 navy
arrow 130 60 300 77 navy
arrow 130 40 300 48 navy
arrow 130 20 300 18 navy
:::

# 4.3 Vector Table

The **vector table** is a table of **addresses that the ARM core branches to when an exception is raised**. These addresses usually hold branch instructions. The table is at **0x00000000**, or on some cores at 0xFFFF0000.

| Exception | Mode | Vector table offset |
|---|---|---|
| Reset | SVC | +0x00 |
| Undefined instruction | UND | +0x04 |
| Software interrupt (SWI) | SVC | +0x08 |
| Prefetch abort | ABT | +0x0C |
| Data abort | ABT | +0x10 |
| Not assigned | – | +0x14 |
| IRQ | IRQ | +0x18 |
| FIQ | FIQ | +0x1C |

A vector entry holds one of these forms of branch:

- **`B <address>`**: a branch relative to the pc. The range is ±32 MB.
- **`LDR pc, [pc, #offset]`**: loads the handler address **from memory** to the pc. The address is an absolute 32-bit value stored close to the vector table. It is slightly slower because of the extra memory access, but can branch to **any address** in memory.
- **`LDR pc, [pc, #-0xFF0]`**: loads the address of a specific interrupt service routine from address 0xFFFFF030 to the pc. It is used only when a **vector interrupt controller (VIC PL190)** is present.
- **`MOV pc, #immediate`**: copies an immediate value into the pc. It can span the full address space, but only with limited alignment: the address must be an 8-bit immediate rotated right by an even number of bits.

:::note Example 1 (a typical vector table)
```
        AREA   VECTORS, CODE, READONLY
        LDR    pc, [pc, #0x18]     ; 0x00 reset      -> resetHandler
        LDR    pc, [pc, #0x18]     ; 0x04 undefined  -> undefHandler
        LDR    pc, [pc, #0x18]     ; 0x08 SWI        -> swiHandler
        LDR    pc, [pc, #0x18]     ; 0x0C prefetch   -> pabtHandler
        LDR    pc, [pc, #0x18]     ; 0x10 data abort -> dabtHandler
        NOP                        ; 0x14 not used
        LDR    pc, [pc, #0x18]     ; 0x18 IRQ        -> irqHandler
        LDR    pc, [pc, #0x18]     ; 0x1C FIQ        -> fiqHandler
        DCD    resetHandler        ; 0x20 table of handler addresses
        DCD    undefHandler        ; 0x24
        DCD    swiHandler, pabtHandler, dabtHandler, 0
        DCD    irqHandler, fiqHandler
```
**Offset calculation for the SWI entry (0x08):** the pc reads as 0x08 + 8 = 0x10. The handler address is at 0x28, so the offset = 0x28 − 0x10 = **0x18**. It is the same for every entry, because each address is exactly 0x20 after its vector.
**VIC form, IRQ entry:** 0x18 + 8 − 0xFF0 = 0x20 − 0xFF0 = **0xFFFFF030** (modulo 2^{32}).
:::

# 4.4 Exception Priorities

Exceptions **can occur at the same time**, so the processor uses a priority mechanism. The table shows the priorities (1 is highest) and the state of the interrupt masks on entry.

| Exception | Priority | I bit | F bit |
|---|---|---|---|
| Reset | 1 | 1 | 1 |
| Data abort | 2 | 1 | – |
| Fast interrupt request | 3 | 1 | 1 |
| Interrupt request | 4 | 1 | – |
| Prefetch abort | 5 | 1 | – |
| Software interrupt | 6 | 1 | – |
| Undefined instruction | 6 | 1 | – |

A dash means that the F bit is not changed. SWI and undefined instruction share the lowest priority, because an instruction **cannot be both** at once.

- **Reset:** highest priority; always taken when signalled. The handler initialises the system: it sets up memory and caches, external interrupt sources and the **stack pointers of all processor modes**. IRQ and FIQ are masked, so they should not be enabled until this is done. No SWI, undefined instruction or memory access that may abort should be used in the first few instructions.
- **Data abort:** raised when the memory controller or MMU shows that an **invalid memory address** has been accessed, or when the current code tries to read or write memory **without the correct access permissions**. An FIQ can be raised inside a data abort handler, since FIQs are not disabled.
- **FIQ:** occurs when an external peripheral drives the FIQ pin (nFIQ, active low). It is the **highest priority interrupt**. The core disables both IRQ and FIQ on entry, so no external source can interrupt the handler unless it is allowed by software.
- **IRQ:** occurs when an external peripheral drives the IRQ pin (nIRQ, active low). The IRQ handler is entered if neither an FIQ nor a data abort occurs. IRQs are disabled on entry, and should remain disabled until the current source has been cleared.
- **Prefetch abort:** an attempt to fetch an instruction results in a memory fault. It is raised when the instruction reaches the **execute** stage and no higher exception has been raised. FIQs may still occur in its handler.
- **SWI:** occurs when an SWI instruction is executed and no higher-priority exception is flagged. The mode becomes supervisor. If a system uses nested SWI calls, lr_svc and spsr_svc must be stored first.
- **Undefined instruction:** an instruction not in the ARM or Thumb instruction set reaches the execute stage. The core first "asks" the coprocessors whether they can handle it. If none claims it, the exception is raised.

:::note Example 2 (two exceptions together)
**(a) IRQ and data abort at the same time:** data abort has the higher priority (2), so its handler is entered first; IRQ stays pending until I is cleared.
**(b) FIQ and data abort together:** the data abort is entered first, then the FIQ is taken immediately because the F bit is not set. When the FIQ handler finishes, the data abort handler runs. This guarantees that the abort is not missed.
**(c) IRQ and FIQ together:** FIQ is serviced first. IRQ is taken after the FIQ handler returns.
:::

# 4.5 Link Register Offsets

When an exception occurs, the **lr is set to a specific address based on the current pc**. For example, on an IRQ the lr points to the last executed instruction **plus 8**. The pc must be corrected, so that it is not corrupted when returning, and the offset depends on the exception.

| Exception | Return address | Use |
|---|---|---|
| Reset | – | lr is not defined on a reset |
| Data abort | **lr − 8** | Points to the instruction that caused the data abort (to retry it) |
| FIQ | **lr − 4** | Return address from the FIQ handler |
| IRQ | **lr − 4** | Return address from the IRQ handler |
| Prefetch abort | **lr − 4** | Points to the instruction that caused the prefetch abort |
| SWI | **lr** | Points to the next instruction after the SWI |
| Undefined instruction | **lr** | Points to the next instruction after the undefined one |

**Why lr − 4 for an IRQ?** An interrupt is taken after the instruction in the execute stage has finished. Suppose that instruction is at address A. The next one to run is at A + 4, but the core stores A + 8 in lr. So the return address is lr − 4 = A + 4.

**Three ways to return from an IRQ or FIQ handler:**

:::note Example 3 (returning from an interrupt handler)
**Method 1:** subtract in the return instruction.
```
handler
        ; <handler code>
        SUBS  pc, r14, #4          ; pc = r14 - 4, cpsr = spsr
```
The **S** suffix with pc as the destination makes the core **restore the cpsr from the spsr**.
**Method 2:** subtract at the beginning of the handler.
```
handler
        SUB   r14, r14, #4         ; r14 = r14 - 4
        ; <handler code>
        MOVS  pc, r14              ; return, cpsr = spsr
```
**Method 3:** store the corrected address with other registers on the interrupt stack.
```
handler
        SUB   r14, r14, #4         ; r14 = r14 - 4
        STMFD r13!, {r0-r3, r14}   ; store context
        ; <handler code>
        LDMFD r13!, {r0-r3, pc}^   ; return
```
The **^** symbol at the end of the LDM forces the cpsr to be restored from the spsr. This is the usual method when registers must be saved.
:::

# 4.6 Interrupts

There are two types of interrupts on an ARM processor:

1. **External interrupts** raised by a peripheral: **IRQ and FIQ**. They are exceptions.
2. **Software interrupt:** a specific instruction (**SWI**) that causes an exception.

Both suspend the normal flow of a program.

## 4.6.1 Assigning interrupts

A system designer can decide **which hardware peripheral produces which interrupt request**, in hardware or software. An **interrupt controller** connects multiple external interrupts to one of the two ARM interrupt requests. Good controllers allow an external interrupt to raise either an IRQ or an FIQ. Standard design practice:

- **Software interrupts** are normally reserved to call **privileged operating system routines**. For example, an SWI can change a program running in user mode to a privileged mode.
- **Interrupt requests (IRQ)** are normally assigned to **general-purpose interrupts**, such as a periodic timer interrupt that forces a context switch. IRQ has a **lower priority and higher latency** than FIQ.
- **Fast interrupt requests (FIQ)** are normally reserved for a **single interrupt source that requires a fast response time**, such as direct memory access used to move blocks of memory. In an embedded OS design, FIQ is used for a specific application and the general OS work is left to IRQ.

:::fig Interrupt controller connecting devices to the core
type: draw
size: 460 122
poly 10 94 100 94 100 112 10 112 fill=blue thin
text 55 100 "Timer" center
poly 10 70 100 70 100 88 10 88 fill=blue thin
text 55 76 "UART" center
poly 10 46 100 46 100 64 10 64 fill=blue thin
text 55 52 "Keypad" center
poly 10 14 100 14 100 32 10 32 fill=pink thin
text 55 20 "DMA (urgent)" center
poly 170 10 280 10 280 114 170 114 fill=cream thin
text 225 74 "Interrupt" center bold
text 225 62 "controller" center bold
text 225 44 "enable, mask" center size=6.4
text 225 34 "and status registers" center size=6.4
arrow 100 103 170 103 thin
arrow 100 79 170 79 thin
arrow 100 55 170 55 thin
arrow 100 23 170 23 red
poly 360 10 450 10 450 114 360 114 fill=green thin
text 405 66 "ARM core" center bold
text 405 52 "I and F bits" center size=6.4
arrow 280 86 360 86 navy
text 320 91 "nIRQ" center
arrow 280 30 360 30 red
text 320 35 "nFIQ" center
:::

## 4.6.2 Interrupt latency

**Interrupt latency** is the **interval of time from an external interrupt request signal being raised to the first fetch of an instruction of the specific interrupt service routine (ISR)**. It depends on both the hardware and the software. System architects must balance the design to handle multiple simultaneous sources and minimise latency. If interrupts are not handled in time, the system shows slow response times.

**Software methods to reduce latency:**

- **Nested interrupt handler:** allows **further interrupts to occur even while servicing** an existing interrupt. Interrupts are re-enabled as soon as the source has been serviced (so that it does not generate more) but before the handling is complete. The nested interrupt must return to the original handler when finished.
- **Prioritisation:** the interrupt controller is programmed to **ignore interrupts of the same or lower priority** than the one being handled, so only a higher-priority task can interrupt the handler. Interrupts are then re-enabled. The processor time is spent better, and high-priority interrupts have a lower average latency.

:::fig A three-level nested interrupt
type: draw
size: 460 118
line 20 14 446 14 thin
text 440 4 "time" right size=6.4
text 14 24 "Normal" size=6.4
text 14 50 "ISR 1" size=6.4
text 14 76 "ISR 2" size=6.4
text 14 100 "ISR 3" size=6.4
line 50 26 110 26 navy
arrow 110 26 110 50 red
text 106 38 "interrupt 1" right size=6
line 110 52 170 52 navy
text 140 56 "enable" center size=6
arrow 170 52 170 76 red
text 166 64 "interrupt 2" right size=6
line 170 78 230 78 navy
text 200 82 "enable" center size=6
arrow 230 78 230 98 red
text 226 90 "interrupt 3" right size=6
line 230 100 290 100 navy
arrow 290 100 290 80 thin
text 294 92 "return" size=6
line 290 78 345 78 navy
arrow 345 78 345 54 thin
text 349 66 "return" size=6
line 345 52 395 52 navy
arrow 395 52 395 28 thin
text 399 40 "return" size=6
line 395 26 440 26 navy
:::

## 4.6.3 IRQ and FIQ exceptions

IRQ and FIQ exceptions occur only when the **specific interrupt mask is cleared in the cpsr**. The core continues executing the instruction in the execution stage before it handles the interrupt. An IRQ or FIQ causes the hardware to go through a standard procedure:

1. The processor changes to a **specific interrupt request mode**, which reflects the interrupt raised.
2. The **previous mode's cpsr is saved into the spsr** of the new mode.
3. The **pc is saved in the lr** of the new mode.
4. **Interrupts are disabled**: IRQ, or both IRQ and FIQ, in the cpsr. This immediately stops another interrupt request of the same type being raised.
5. The processor branches to a **specific entry in the vector table**.

:::note Example 4 (IRQ while in user mode)
```
PRE    cpsr = nzcvqift_USER, both interrupts enabled
       an IRQ is raised while the instruction at address A completes
POST   spsr_irq = nzcvqift_USER
       cpsr     = nzcvqIft_IRQ        (I = 1, F unchanged)
       r14_irq  = A + 8
       pc       = 0x00000018
```
The software handler takes over, finds which device raised the interrupt and services it. It then restores the context: the original mode returns when the spsr_irq is copied back into the cpsr and the pc is set to r14 − 4.
:::

:::note Example 5 (FIQ while in user mode)
```
POST   spsr_fiq = nzcvqift_USER
       cpsr     = nzcvqIFt_FIQ        (I = 1 and F = 1)
       r14_fiq  = A + 8
       pc       = 0x0000001C
```
Both IRQ and FIQ are disabled. In FIQ mode it is **not necessary to save r8 to r12**, because these registers are banked. They can hold temporary data such as buffer pointers or counters, so FIQ is ideal for a **single-source, high-priority, low-latency** interrupt.
:::

| Point | IRQ | FIQ |
|---|---|---|
| Priority | Lower (4) | Higher (3) |
| Vector offset | 0x18 | 0x1C (last entry: the handler can start there) |
| Banked registers | r13, r14, spsr | r8 to r14, spsr |
| Masks set on entry | I | I and F |
| Latency | Higher | Lower |
| Typical source | Timer, UART, general devices | DMA, one urgent device |

## 4.6.4 Enabling and disabling IRQ and FIQ exceptions

The **software** enables interrupts by changing the masks in the cpsr, using MRS, BIC or ORR, and MSR. The processor must be in a **privileged mode**.

| Action | IRQ | FIQ |
|---|---|---|
| Mask bit | I = bit 7 = 0x80 | F = bit 6 = 0x40 |
| **Enable** | `MRS r1, cpsr` | `MRS r1, cpsr` |
| | `BIC r1, r1, #0x80` | `BIC r1, r1, #0x40` |
| | `MSR cpsr_c, r1` | `MSR cpsr_c, r1` |
| **Disable** | `MRS r1, cpsr` | `MRS r1, cpsr` |
| | `ORR r1, r1, #0x80` | `ORR r1, r1, #0x40` |
| | `MSR cpsr_c, r1` | `MSR cpsr_c, r1` |

:::note Example 6 (enable, then disable both)
```
PRE   cpsr = nzcvqIFt_SVC
      MRS   r1, cpsr
      BIC   r1, r1, #0xC0       ; clear I and F: enable both
      MSR   cpsr_c, r1
POST  cpsr = nzcvqift_SVC
```
```
PRE   cpsr = nzcvqift_SVC
      MRS   r1, cpsr
      ORR   r1, r1, #0xC0       ; set I and F: disable both
      MSR   cpsr_c, r1
POST  cpsr = nzcvqIFt_SVC
```
The interrupt request is enabled or disabled only when the MSR completes the **execution stage** of the pipeline. Interrupts can still be raised or masked before that.
:::

# 4.7 Basic Interrupt Stack Design and Implementation

Exception handlers make extensive use of **stacks**, and each mode has a **dedicated register (banked r13)** that holds its stack pointer. The design of the stacks depends on:

- **Operating system requirements:** each OS has its own requirements for stack design.
- **Target hardware:** it gives a physical limit on the size and position of the stack in memory.

Two design decisions are needed:

- The **location** decides where in the memory map the stack begins. Most ARM-based systems use a stack that **descends**, with the top of the stack at a high memory address.
- The **size** depends on the type of handler: nested or non-nested. A **nested** handler needs more memory, since the stack grows with the number of nested interrupts.

A good stack design tries to avoid **stack overflow**, where the stack extends beyond its memory, because it causes instability. Software techniques can detect it: **memory protection** (a guard region) or a **stack check function** at the start of each routine. The IRQ mode stack has to be set up **before interrupts are enabled**, normally in the initialisation code.

:::fig Two typical memory layouts
type: draw
size: 460 150
text 120 138 "Layout A" center bold
text 340 138 "Layout B" center bold
poly 60 108 180 108 180 128 60 128 fill=blue thin
text 120 115 "User stack" center
poly 60 88 180 88 180 108 60 108 fill=cream thin
text 120 95 "Heap" center
poly 60 68 180 68 180 88 60 88 fill=green thin
text 120 75 "Code" center
poly 60 48 180 48 180 68 60 68 fill=pink thin
text 120 55 "Interrupt stack" center bold
poly 60 28 180 28 180 48 60 48 fill=grey thin
text 120 35 "Vector table" center
text 55 29 "0x00000000" right size=6.2
poly 280 108 400 108 400 128 280 128 fill=pink thin
text 340 115 "Interrupt stack" center bold
poly 280 88 400 88 400 108 280 108 fill=blue thin
text 340 95 "User stack" center
poly 280 68 400 68 400 88 280 88 fill=cream thin
text 340 75 "Heap" center
poly 280 48 400 48 400 68 280 68 fill=green thin
text 340 55 "Code" center
poly 280 28 400 28 400 48 280 48 fill=grey thin
text 340 35 "Vector table" center
text 275 29 "0x00000000" right size=6.2
arrow 190 126 190 110 navy
arrow 190 66 190 50 red
arrow 410 126 410 110 red
arrow 410 106 410 90 navy
text 230 10 "The arrows show the direction in which each stack grows (towards lower addresses)" center size=6.4 italic
:::

- **Layout A** is the traditional layout: the interrupt stack is stored **underneath the code segment**, just above the vector table. If it overflows, it **overwrites the vector table**, and the system fails at the next exception.
- **Layout B** has the interrupt stack at the **top of memory, above the user stack**. Its main advantage is that the **vector table is not corrupted** when a stack overflow occurs, so the system has a chance to correct itself when the overflow is identified.

:::note Example 7 (setting up the stacks)
Suppose the stacks are: user stack at 0x20000, IRQ stack at 0x8000 and SVC stack at 0x7F80 (0x80 = 128 bytes for SVC). After reset the core is in SVC mode.
**Supervisor stack:** the core starts in SVC mode, so only r13_svc has to be loaded.
```
USR_Stack   EQU   0x20000
IRQ_Stack   EQU   0x8000
SVC_Stack   EQU   IRQ_Stack-128
Usr32md     EQU   0x10            ; user mode
IRQ32md     EQU   0x12            ; IRQ mode
Sys32md     EQU   0x1f            ; system mode
NoInt       EQU   0xc0            ; disable interrupts

        LDR   r13, =SVC_Stack          ; r13_svc
        MOV   r2, #NoInt+IRQ32md
        MSR   cpsr_c, r2               ; change to IRQ mode
        LDR   r13, =IRQ_Stack          ; r13_irq
        MOV   r2, #Sys32md
        MSR   cpsr_c, r2               ; change to system mode
        LDR   r13, =USR_Stack          ; r13_usr
```
System mode is used for the user stack, because it shares r13 with user mode but is **privileged**, so the mode can still be changed later. Interrupts are kept disabled until all the stacks are ready.
:::

:::note Example 8 (a simple non-nested IRQ handler)
```
irq_handler
        SUB   r14, r14, #4             ; adjust the return address
        STMFD r13!, {r0-r3, r12, r14}  ; save the context on the IRQ stack
        LDR   r0, =INT_STATUS
        LDR   r1, [r0]                 ; which device raised the interrupt?
        TST   r1, #0x01                ; bit 0: timer
        BLNE  timer_isr
        TST   r1, #0x02                ; bit 1: UART
        BLNE  uart_isr
        LDMFD r13!, {r0-r3, r12, pc}^  ; restore the context and return
```
The handler saves only the registers it may corrupt. The service routines must preserve r1, or the status should be read again. IRQs stay disabled until the return, so the handler should be short.
:::

# 4.8 Lab Programs on Interrupts and Exceptions

**Program 10: enabling and disabling interrupts.** The program starts in supervisor mode (Keil runs start-up code; choose supervisor mode there).

```
        AREA   INTR, CODE, READONLY
        ENTRY
        MRS    r0, cpsr            ; read the present status
        BIC    r1, r0, #0x80       ; enable IRQ: I = 0
        MSR    cpsr_c, r1
        MRS    r2, cpsr            ; r2: bit 7 is 0
        ORR    r1, r2, #0x80       ; disable IRQ: I = 1
        MSR    cpsr_c, r1
        MRS    r3, cpsr            ; r3: bit 7 is 1
STOP    B      STOP
        END
```

**Result:** r0 = 0x000000D3, r2 = **0x00000053** (IRQ enabled), r3 = **0x000000D3** (IRQ disabled).

**Program 11: divide by zero, invalid operation and overflow.** ARM7 has no divide instruction and no divide-by-zero exception, so the software must test for it. Here an error code is returned for each case.

```
        AREA   ERRORS, CODE, READONLY
        ENTRY
        LDR    r13, =0x40001000    ; stack
        MOV    r0, #50             ; dividend
        MOV    r1, #0              ; divisor
        BL     divide              ; divide by zero: r2 = 1
        MOV    r5, r2
        LDR    r0, =0x7FFFFFFF
        ADDS   r0, r0, #1          ; signed overflow: V = 1
        MOVVS  r6, #2              ; r6 = 2: overflow detected
        MOV    r0, #50
        MOV    r1, #7
        BL     divide              ; 50 / 7: r0 = 7, r3 = 1, r2 = 0
STOP    B      STOP

divide  CMP    r1, #0
        MOVEQ  r2, #1              ; error code 1: divide by zero
        MOVEQ  pc, lr
        MOV    r3, r0              ; r3 = remainder
        MOV    r0, #0              ; r0 = quotient
again   CMP    r3, r1
        SUBHS  r3, r3, r1          ; repeated subtraction
        ADDHS  r0, r0, #1
        BHS    again
        MOV    r2, #0              ; no error
        MOV    pc, lr
        END
```

**Result:** r5 = 1 (divide by zero found), r6 = 2 (overflow found), and then 50 ÷ 7 gives quotient r0 = **7** and remainder r3 = **1**. An **invalid operation** (an undefined instruction) is caught by the core itself: it enters undefined mode and jumps to vector **0x04**, where a handler can record the address lr − 4 of the faulty instruction and return with `MOVS pc, r14`.

# 4.9 Firmware and Bootloader

**Firmware** is the **deeply embedded, low-level software that provides an interface between the hardware and the application or operating system level software**. It resides in **ROM** and executes when power is applied to the embedded hardware. It can remain active after system initialisation and support basic system operations.

A **bootloader** is a **small application that installs the operating system or application onto a hardware target**. It exists only up to the point that the operating system or application is executing, and is commonly incorporated into the firmware.

**Firmware execution flow:**

| Stage | Features |
|---|---|
| 1. Set up target platform | Program the hardware system registers; platform identification; diagnostics; debug interface; command line interpreter |
| 2. Abstract the hardware | Hardware abstraction layer (HAL); device drivers |
| 3. Load a bootable image | Basic filing system; image file format |
| 4. Relinquish control | Alter the pc to point into the new image |

**Stage 1: set up the target platform.** Prepare the environment to boot an operating system.

- **Program the hardware system registers** and make sure that the platform is correctly initialised, for example by moving the control registers to a known address or changing the memory map.
- **Platform identification:** the same executable can run on different cores and platforms, by reading the processor number in CP15 and checking for the presence of particular peripherals.
- **Diagnostics** software helps to find basic hardware malfunctions quickly.
- **Debug capability:** software that sets up breakpoints in RAM, lists and modifies memory, shows processor register contents, and disassembles memory into ARM and Thumb mnemonics.
- **Command line interpreter (CLI):** used on more advanced firmware; the user types commands to change the operating system to be booted. On embedded systems it is usually controlled by a host terminal application over a serial or network connection.

**Stage 2: abstract the hardware.** The **hardware abstraction layer (HAL)** is a software layer that **hides the underlying hardware by providing a set of defined programming interfaces**. When you move to a new platform, these interfaces remain constant but the implementation changes. The code that communicates with a specific peripheral is a **device driver**, which provides a standard application programming interface (API) to read and write to the peripheral.

**Stage 3: load a bootable image.** The basic firmware feature is to load an operating system or application image. ARM-based systems store images in different ways: plain binary, **ELF** (executable and linking format, the most common) or COFF. If the image is in flash with a **flash ROM filing system (FFS)**, multiple executables can be stored. The image can be **copied to RAM**, or executed directly from ROM. An image may also be compressed or encrypted.

**Stage 4: relinquish control.** The bootloader hands over control of the platform to an operating system or application by altering the pc. The exception vectors, and the hardware if necessary, are put in a state for the new image. For Linux, a data structure is passed that describes the environment: amount of RAM, type of core and so on.

:::fig Firmware execution flow
type: flow
Set up platform | registers, diagnostics, CLI | cream
Abstract hardware | HAL, device drivers | blue
Load image | file system, image format | green
Relinquish control | pc = start of the new image | pink
:::

# 4.10 ARM Firmware Suite (AFS)

ARM has developed a firmware package called the **ARM Firmware Suite (AFS)**. It is designed purely for ARM-based embedded systems and supports a number of boards and processors, including the Intel XScale and StrongARM processors. The package includes two major pieces of technology: **µHAL** (pronounced micro-HAL) and **Angel**.

- **µHAL** is a **hardware abstraction layer** that provides a low-level device driver framework. It allows an operating system or RTOS to be ported to different communication devices (USB, Ethernet or serial) with a standard API. When a port takes place, the hardware-specific code must be written according to the µHAL API framework.
- **Angel** is a **debug monitor** that allows communication between a host debugger and a target platform. It lets you inspect and modify memory, download and execute images, set breakpoints and display processor register contents, all through the host debugger. The Angel debug monitor must have access to the SWI and IRQ or FIQ vectors.

**Main features supported by µHAL:**

- **System initialisation:** setting up the target platform and processor core.
- **Polled serial driver:** a basic method of communication with a host.
- **LED support:** allows control over the LEDs for simple user feedback. The LEDs can show the application status.
- **Timer support:** allows a periodic interrupt to be set up. This is essential for preemptive context-switching operating systems.
- **Interrupt controllers:** support for different interrupt controllers.

The **boot monitor** in µHAL contains a CLI.

# 4.11 Red Hat RedBoot

**RedBoot** is a firmware tool developed by **Red Hat**. It is provided under an **open source licence** with no royalties or up-front fees. It is designed to execute on different CPUs (ARM, MIPS, SH and so on). It provides both **debug capability** through GNU Debugger (GDB) and a **bootloader**. The RedBoot software core is based on a HAL.

**Main features supported by RedBoot:**

- **Communication:** configuration is over **serial or Ethernet**. For serial, the X-Modem protocol is used to communicate with the GNU Debugger; for Ethernet, TCP is used. RedBoot supports a range of network standards, such as **bootp, telnet and tftp**.
- **Flash ROM memory management:** provides a set of filing system routines that can download, update and erase images in flash ROM. Images can be compressed or uncompressed.
- **Full operating system support:** supports loading and booting of embedded Linux, Red Hat eCos and many other popular operating systems. For embedded Linux, RedBoot can define parameters that are passed directly to the kernel upon booting.

| Point | ARM Firmware Suite | RedBoot |
|---|---|---|
| Developer | ARM | Red Hat |
| Licence | ARM package | Open source, no royalty |
| Processors | ARM-based only (including XScale and StrongARM) | ARM, MIPS, SH and others |
| Main parts | µHAL and Angel | HAL, GDB debugging, bootloader |
| Communication | Serial, USB, Ethernet through µHAL | Serial (X-Modem), Ethernet (TCP, bootp, telnet, tftp) |

# 4.12 Example: Sandstone

**Sandstone** is a **minimal system**, designed by the textbook authors to show the basics of firmware. It carries out only the following tasks:

- set up the target platform environment;
- load a bootable image into memory;
- relinquish control to an operating system.

It is **very basic and has no user interaction**: it is a static design that cannot be configured after the build is complete. It is written entirely in **ARM assembler** and is specific to one platform.

| Feature | Configuration |
|---|---|
| Code | ARM instructions only |
| Tool chain | ARM Developer Suite 1.2 |
| Image size | 700 bytes |
| Source | 17 KB |
| Memory | Remapped |
| Target | ARM Evaluator-7T, which includes an ARM7TDMI core |

## 4.12.1 Sandstone directory layout

:::fig Sandstone directory layout
type: draw
size: 460 116
text 30 100 "sand" bold size=7.6
line 36 96 36 20 thin
line 36 84 70 84 thin
text 74 81 "readme.txt" size=7
text 200 81 "description of the firmware" size=6.4 italic
line 36 62 70 62 thin
text 74 59 "makefile" size=7
text 200 59 "build instructions: brickmaker and the ADS tools" size=6.4 italic
line 36 40 70 40 thin
text 74 37 "build" bold size=7
text 200 37 "src (assembly sources), obj (object files), image (final binary sand.bin)" size=6.4 italic
line 36 20 70 20 thin
text 74 17 "payload" bold size=7
text 200 17 "the bootable image: slos.bin" size=6.4 italic
:::

The directory layout has a style common to many projects: the source file is `sand.s` under `build/src`; the object files made by the assembler go to `build/obj`; the linker output, the final Sandstone image, is placed in `build/image`. This image includes both the Sandstone code and the **payload**. The payload image (the image that is loaded and booted) is found in the *payload* directory.

## 4.12.2 Sandstone code structure

Sandstone consists of a **single assembler file**. The file is broken down into **five steps**:

| Step | Description |
|---|---|
| 1 | Take the reset exception |
| 2 | Start initialising the hardware |
| 3 | Remap memory |
| 4 | Initialise communication hardware |
| 5 | Bootloader: copy the payload and relinquish control |

:::fig Execution flow of Sandstone
type: steps
cols: 3
Reset exception | branch to sandstone_start; other vectors are dummy handlers | pink
Initialise hardware | system registers; set up LEDs; read the ID | cream
Remap memory | SRAM moved to address 0; ROM moved up | blue
Serial port | 9600 baud, no parity, 1 stop bit; print a banner | green
Boot | copy payload to 0x00000000; pc = 0x00000000 | lav
:::

**Step 1: take the reset exception.** Execution begins with a reset exception. Only the reset vector entry is required in the default vector table; it is the very first instruction executed. All the other vectors branch to a unique **dummy handler**, a branch instruction that causes an infinite loop. It is assumed that no exception or interrupt will occur during the operation of Sandstone. The reset vector is used to move execution flow to the second stage.

```
        AREA   start, CODE, READONLY
        ENTRY
sandstone_start
        B      sandstone_init1     ; reset vector
        B      ex_und              ; undefined vector
        B      ex_swi              ; SWI vector
        B      ex_pabt             ; prefetch abort vector
        B      ex_dabt             ; data abort vector
        NOP                        ; not used
        B      int_irq             ; IRQ vector
        B      int_fiq             ; FIQ vector
ex_und  B      ex_und              ; loop forever
ex_swi  B      ex_swi
ex_pabt B      ex_pabt
ex_dabt B      ex_dabt
int_irq B      int_irq
int_fiq B      int_fiq
```

*Results of step 1:* dummy handlers are set up; control is passed to the code that initialises the hardware.

**Step 2: start initialising the hardware.** The primary phase in initialising hardware is setting up the **system registers**. They have to be set up before the hardware can be accessed. For example, the Evaluator-7T has a seven-segment display used as feedback to show that the firmware is active. The base address of the system registers must be placed at a known location; here the default address is 0x03FF0000.

*Results of step 2:* the system registers are set from a known base address; the segment display is configured so that it can be used to display progress.

**Step 3: remap memory.** One of the major activities of hardware initialisation is to **set up the memory environment**. Sandstone sets up SRAM and remaps memory. The platform starts in a known memory state, as shown in the table.

| Memory type | Start address | End address | Size |
|---|---|---|---|
| Flash ROM | 0x00000000 | 0x0007FFFF | 512 KB |
| SRAM bank 0 | Unavailable | Unavailable | 256 KB |
| SRAM bank 1 | Unavailable | Unavailable | 256 KB |

At power-up only the **flash ROM** is available. The two SRAM banks are not yet initialised. After the remap:

| Type | Start address | End address | Size |
|---|---|---|---|
| Flash ROM | 0x01800000 | 0x0187FFFF | 512 KB |
| SRAM bank 0 | 0x00000000 | 0x0003FFFF | 256 KB |
| SRAM bank 1 | 0x00040000 | 0x0007FFFF | 256 KB |

The difficulty is that the code is **running from the ROM that is being moved**. The remap routine first calculates an absolute address of the next instruction *in the new address space* and loads it, just after changing the memory map, into the pc. The jump to the new location is possible because the pipeline has already fetched the next instructions.

*Results of step 3:* memory has been remapped; the pc now points to step 4 in the newly remapped flash ROM.

**Step 4: initialise communication hardware.** This stage sets up a **serial port** and outputs a standard **banner**, which shows that the firmware is fully functional and memory has been successfully remapped. The serial port is set to **9600 baud, no parity, one stop bit and no flow control**. For example, the banner prints the name, the version, the platform, the core and the memory configuration.

*Results of step 4:* the serial port is initialised; the banner is sent out through the serial port.

**Step 5: bootloader: copy payload and relinquish control.** The final stage **copies a payload and relinquishes control of the pc over to the copied payload**. The code uses LDMIA and STMIA to copy blocks of 32 bytes from flash ROM to SRAM until the end of the payload:

```
        LDR    r12, =PAYLOAD       ; start address of the payload in ROM
        LDR    r13, =PAYLOAD_LEN   ; length in bytes, a multiple of 32
        MOV    r14, #0x9000        ; destination in SRAM
_copy
        LDMIA  r12!, {r0-r7}       ; copy 8 words = 32 bytes at a time
        STMIA  r14!, {r0-r7}
        SUBS   r13, r13, #32
        BGT    _copy
```

In Sandstone the destination is address **0x00000000**, the start of the SRAM. When the copy is complete, the pc is loaded with the start address of the payload (`MOV pc, #0`), and Sandstone has done its job.

*Results of step 5:* the payload has been copied into SRAM at 0x00000000; control of the pc has been relinquished: pc = 0x00000000; the system is completely booted.

# 4.13 Practice (with answers)

:::panel
1. **An IRQ occurs while the instruction at 0x8010 executes. What are lr_irq and the return address?** lr_irq = 0x8010 + 8 = **0x8018**; return address = 0x8018 − 4 = **0x8014**.
2. **A data abort is caused by the LDR at 0x8020. What is lr_abt, and how is the LDR retried?** lr_abt = **0x8028**; `SUBS pc, r14, #8` returns to 0x8020.
3. **An SWI is at 0x8100. Return address?** lr_svc = **0x8104**; return with `MOVS pc, r14`.
4. **cpsr = 0x000000D3. Which interrupts are enabled?** I = 1 and F = 1: **none**. After `BIC r1, r1, #0x40` and MSR, cpsr = **0x00000093**: FIQ is enabled.
5. **A handler pushes 6 registers and interrupts can nest 4 deep. What is the smallest IRQ stack?** 6 × 4 × 4 = **96 bytes**.
6. **Reset, IRQ and FIQ arrive together. In which order are they taken?** **Reset**, then **FIQ**, then **IRQ** (after software enables them).
7. **How many 32-byte transfers copy a 4 KB payload?** 4096/32 = **128**.
:::

# Quick Revision

:::panel
- On an exception the core saves cpsr to spsr, pc to lr, sets the mode and loads the pc from the vector address.
- Modes: SWI and Reset: SVC; aborts: ABT; undefined: UND; IRQ; FIQ. User and system are entered only by software.
- Vectors: 00 Reset, 04 Undef, 08 SWI, 0C Prefetch, 10 Data abort, 18 IRQ, 1C FIQ.
- Priority: Reset, Data abort, FIQ, IRQ, Prefetch abort, then SWI and Undefined.
- Return: IRQ, FIQ and prefetch abort lr − 4; data abort lr − 8; SWI and undefined lr.
- Interrupt latency: request to first ISR instruction. Reduced by nesting and prioritisation.
- Enable IRQ: BIC 0x80; enable FIQ: BIC 0x40; disable: ORR.
- Each mode has its own r13: set up the stacks before enabling interrupts.
- Firmware: set up platform, abstract hardware, load image, relinquish control. AFS = µHAL + Angel. RedBoot = open source.
- Sandstone: reset, initialise hardware, remap memory, serial port, copy payload and boot.
:::

# 4.14 Important Exam Questions

:::panel
1. What is an exception? Explain the ARM processor exceptions and their associated modes.
2. Explain the vector table and the different forms of branch instructions used in it.
3. Explain the exception priorities in ARM.
4. What are link register offsets? Explain the ways of returning from an IRQ handler.
5. Explain how interrupts are assigned. Differentiate between IRQ and FIQ.
6. What is interrupt latency? Explain the methods to reduce it with a neat diagram.
7. Explain, with a diagram, what happens when an IRQ or FIQ is raised in user mode.
8. Write the code to enable and disable IRQ and FIQ interrupts.
9. Explain basic interrupt stack design and implementation with the code to set up the stacks.
10. What are firmware and a bootloader? Explain the firmware execution flow.
11. Explain the ARM firmware suite and Red Hat RedBoot.
12. Explain the Sandstone directory layout and code structure.
:::
