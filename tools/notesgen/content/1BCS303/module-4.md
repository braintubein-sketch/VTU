---
code: 1BCS303
subject: Digital Design and Computer Organization
scheme: VTU 2025 Scheme
module: 4
title: Input/Output Organization and the Memory System
syllabus: Input/Output Organization: Accessing I/O Devices, Interrupts - Interrupt Hardware, Enabling and Disabling Interrupts, Handling Multiple Devices, Direct Memory Access, Buses. The Memory System: Some Basic Concepts, Semiconductor RAM Memories, Read Only Memory, Speed, size and Cost, Cache Memories - Mapping Functions. (Text book 2: Carl Hamacher, Zvonko Vranesic, Safwat Zaky, Computer Organization, 5th edition: 4.1, 4.2.1 to 4.2.3, 4.4, 4.5, 5.1 to 5.5.1)
---

# 4.1 Accessing I/O Devices

A simple way to connect the I/O devices to a computer is a **single bus**. All the devices, the processor and the memory exchange information over it.

:::fig A single-bus structure
type: draw
size: 460 124
line 40 63 420 63 navy thick
text 424 60.4 "Bus" left bold size=7.4
poly 95 88 185 88 185 118 95 118 thin fill=pink
text 140 100.3 "Processor" center bold size=7.6
poly 140 88 147 80.3 143.5 80.3 143.5 72.7 147 72.7 140 65 133 72.7 136.5 72.7 136.5 80.3 133 80.3 thin fill=grey
poly 265 88 355 88 355 118 265 118 thin fill=cream
text 310 100.3 "Memory" center bold size=7.6
poly 310 88 317 80.3 313.5 80.3 313.5 72.7 317 72.7 310 65 303 72.7 306.5 72.7 306.5 80.3 303 80.3 thin fill=grey
poly 53 7 137 7 137 35 53 35 thin fill=blue
text 95 18.3 "I/O device 1" center bold size=7.4
poly 95 35 88 42.7 91.5 42.7 91.5 53.3 88 53.3 95 61 102 53.3 98.5 53.3 98.5 42.7 102 42.7 thin fill=grey
poly 153 7 237 7 237 35 153 35 thin fill=blue
text 195 18.3 "I/O device 2" center bold size=7.4
poly 195 35 188 42.7 191.5 42.7 191.5 53.3 188 53.3 195 61 202 53.3 198.5 53.3 198.5 42.7 202 42.7 thin fill=grey
poly 323 7 407 7 407 35 323 35 thin fill=blue
text 365 18.3 "I/O device n" center bold size=7.4
poly 365 35 358 42.7 361.5 42.7 361.5 53.3 358 53.3 365 61 372 53.3 368.5 53.3 368.5 42.7 372 42.7 thin fill=grey
text 280 18.4 "..." center bold size=10
:::

The bus has three sets of lines: **address, data and control**. Each I/O device has its own set of addresses. When the processor puts an address on the address lines, the device that recognizes it responds to the command on the control lines. The processor requests a read or a write, and the data moves over the data lines.

## 4.1.1 Memory-mapped I/O and I/O-mapped I/O

**Memory-mapped I/O:** the I/O devices and the memory **share the same address space**. Any machine instruction that can access memory can also be used for an I/O device. For example, if DATAIN is the address of the input buffer of a keyboard and DATAOUT that of a display:

```
Move  DATAIN, R0      ; read a character from the keyboard
Move  R0, DATAOUT     ; send it to the display
```

**I/O-mapped I/O (separate I/O space):** the I/O devices have an **address space of their own**, and special instructions such as `In` and `Out` are used. A signal on the bus shows whether the address is for memory or for I/O.

| Point | Memory-mapped I/O | Separate I/O space |
|---|---|---|
| Address space | Shared with memory | Separate |
| Instructions | Any memory instruction | Only `In` and `Out` |
| Memory addresses | Some are lost to I/O | All are for memory |
| Address lines used by devices | All | Fewer, so decoding is simpler |
| Example | ARM, Motorola 68000 | Intel x86 (which allows both) |

## 4.1.2 I/O interface

The hardware that connects a device to the bus is its **device interface**. It has:

- an **address decoder**, which lets the device recognize its address on the address lines;
- a **data register**, which holds the data being moved to or from the processor;
- a **status register**, which holds information about the state of the device;
- **control circuits**, which coordinate the transfers.

The data and status registers are connected to the data lines and have their own addresses.

:::fig I/O interface for an input device
type: draw
size: 460 169.4
line 70 160 430 160 navy thick
text 66 157.4 "address lines" right size=7
line 70 149 430 149 navy thick
text 66 146.4 "data lines" right size=7
line 70 138 430 138 navy thick
text 66 135.4 "control lines" right size=7
poly 80 34 420 34 420 118 80 118 thin fill=grey
text 110 39.4 "I/O interface" center bold size=7.2
poly 106 67 184 67 184 101 106 101 thin fill=blue
text 145 85.6 "Address" center bold size=7.4
text 145 77 "decoder" center bold size=7.4
poly 206 67 284 67 284 101 206 101 thin fill=cream
text 245 85.6 "Control" center bold size=7.4
text 245 77 "circuits" center bold size=7.4
poly 305 67 405 67 405 101 305 101 thin fill=green
text 355 85.6 "Data and status" center bold size=7.4
text 355 77 "registers" center bold size=7.4
arrow 145 160 145 101 navy
dot 145 160
poly 245 138 251 131.4 248 131.4 248 107.6 251 107.6 245 101 239 107.6 242 107.6 242 131.4 239 131.4 thin fill=grey
poly 355 149 362 141.3 358.5 141.3 358.5 108.7 362 108.7 355 101 348 108.7 351.5 108.7 351.5 141.3 348 141.3 thin fill=grey
arrow 184 84 206 84 navy
arrow 284 84 305 84 navy
poly 305 7 405 7 405 29 305 29 thin fill=pink
text 355 15.3 "Input device" center bold size=7.4
arrow 355 29 355 67 navy
:::

## 4.1.3 Program-controlled I/O

I/O devices are far slower than the processor. A person types a few characters in a second; the processor executes millions of instructions between two characters. So a character must be read **only when it is ready**. A **status flag** tells this.

- **SIN** = 1 when a character has been typed and is in DATAIN. It is cleared to 0 when the processor reads DATAIN.
- **SOUT** = 1 when the display is ready for a character. It is cleared to 0 when the processor writes into DATAOUT.
- **KEN** and **DEN** in the control register allow interrupts from the keyboard and the display. **KIRQ** and **DIRQ** show their interrupt requests.

:::fig Registers of a keyboard and display interface
type: draw
size: 460 119.4
text 110 91.4 "DATAIN" right bold size=7.4
poly 116 85 388 85 388 103 116 103 thin fill=blue
text 252 91.5 "character (8 bits)" center size=7
text 110 65.4 "DATAOUT" right bold size=7.4
poly 116 59 388 59 388 77 116 77 thin fill=blue
text 252 65.5 "character (8 bits)" center size=7
text 110 39.4 "STATUS" right bold size=7.4
poly 116 33 150 33 150 51 116 51 thin fill=white
poly 150 33 184 33 184 51 150 51 thin fill=white
poly 184 33 218 33 218 51 184 51 thin fill=white
poly 218 33 252 33 252 51 218 51 thin fill=white
poly 252 33 286 33 286 51 252 51 thin fill=cream
text 269 39.5 "DIRQ" center size=7
poly 286 33 320 33 320 51 286 51 thin fill=cream
text 303 39.5 "KIRQ" center size=7
poly 320 33 354 33 354 51 320 51 thin fill=cream
text 337 39.5 "SOUT" center size=7
poly 354 33 388 33 388 51 354 51 thin fill=cream
text 371 39.5 "SIN" center size=7
text 110 13.4 "CONTROL" right bold size=7.4
poly 116 7 150 7 150 25 116 25 thin fill=white
poly 150 7 184 7 184 25 150 25 thin fill=white
poly 184 7 218 7 218 25 184 25 thin fill=white
poly 218 7 252 7 252 25 218 25 thin fill=white
poly 252 7 286 7 286 25 252 25 thin fill=white
poly 286 7 320 7 320 25 286 25 thin fill=white
poly 320 7 354 7 354 25 320 25 thin fill=cream
text 337 13.5 "DEN" center size=7
poly 354 7 388 7 388 25 354 25 thin fill=cream
text 371 13.5 "KEN" center size=7
text 133 107.4 "7" center size=6.4
text 167 107.4 "6" center size=6.4
text 201 107.4 "5" center size=6.4
text 235 107.4 "4" center size=6.4
text 269 107.4 "3" center size=6.4
text 303 107.4 "2" center size=6.4
text 337 107.4 "1" center size=6.4
text 371 107.4 "0" center size=6.4
text 396 107.4 "bit" left size=6.4
:::

In **program-controlled I/O** the processor tests a status flag again and again until the device is ready. This is called **polling**. The program below reads a line of characters from the keyboard, stores it in memory and shows it on the display. (`TestBit #k` tests bit k of the location.)

```
        Move       #LINE, R0       ; address of the buffer
WAITK   TestBit    #0, STATUS      ; has a character been typed (SIN)?
        Branch=0   WAITK           ; no, test again
        Move       DATAIN, R1      ; read the character
WAITD   TestBit    #1, STATUS      ; is the display ready (SOUT)?
        Branch=0   WAITD           ; no, test again
        Move       R1, DATAOUT     ; show the character
        MoveByte   R1, (R0)+       ; store it, move the pointer
        Compare    #$0D, R1        ; is it a carriage return?
        Branch≠0   WAITK           ; no, get the next character
        Move       #$0A, DATAOUT   ; send a line feed
        Call       PROCESS         ; use the line that was read
```

**Three ways of doing I/O transfers:**

| Method | Who waits | Who moves the data | Use |
|---|---|---|---|
| **Program-controlled I/O** | The processor waits in a loop | Processor | Simple, slow devices |
| **Interrupts** | Nobody: the device sends a signal when it is ready | Processor, in a service routine | Keyboard, printer, timer |
| **Direct memory access (DMA)** | Nobody | The device interface, without the processor | Large blocks at high speed: disk, network |

# 4.2 Interrupts

In program-controlled I/O the processor does no useful work while it waits. A better way is that the **device alerts the processor** when it is ready, by sending a hardware signal called an **interrupt** over a line of the control bus, the **interrupt-request line**. The processor can then do other work.

**Example.** A program does computations and prints the results on a line printer. It has two routines, COMPUTE and PRINT. COMPUTE produces n lines, and PRINT sends one line at a time to the printer. With interrupts, PRINT sends a line, and then the processor goes on with COMPUTE. When the printer is ready for the next line, it sends an interrupt request. The processor stops COMPUTE, executes PRINT for one line, and goes back to COMPUTE.

The routine that is executed in response to an interrupt request is the **interrupt-service routine (ISR)**. PRINT is the ISR in this example.

:::fig Transfer of control through an interrupt
type: draw
size: 460 149.4
text 150 137.4 "Program 1: COMPUTE" center bold size=7.4
text 350 137.4 "Program 2: PRINT (ISR)" center bold size=7.4
poly 105 115 195 115 195 133 105 133 thin fill=white
text 150 121.4 "1" center size=7.2
poly 105 97 195 97 195 115 105 115 thin fill=white
text 150 103.4 "2" center size=7.2
poly 105 79 195 79 195 97 105 97 thin fill=white
text 150 85.4 "..." center size=7.2
poly 105 61 195 61 195 79 105 79 thin fill=pink
text 150 67.4 "i" center size=7.2
poly 105 43 195 43 195 61 105 61 thin fill=cream
text 150 49.4 "i + 1" center size=7.2
poly 105 25 195 25 195 43 105 43 thin fill=white
text 150 31.4 "..." center size=7.2
poly 105 7 195 7 195 25 105 25 thin fill=white
text 150 13.4 "M" center size=7.2
poly 290 97 410 97 410 115 290 115 thin fill=blue
text 350 103.4 "first instruction" center size=7.2
poly 290 79 410 79 410 97 290 97 thin fill=white
text 350 85.4 "..." center size=7.2
poly 290 61 410 61 410 79 290 79 thin fill=white
text 350 67.4 "..." center size=7.2
poly 290 43 410 43 410 61 290 61 thin fill=blue
text 350 49.4 "Return-from-interrupt" center size=7.2
text 58 73.4 "interrupt" center italic size=7
text 58 64.4 "occurs here" center italic size=7
arrow 84 71 104 70 red
arrow 196 68 288 105 navy
arrow 289 50 196 51 navy
text 226 97.4 "PC and PS saved" center size=6.6
text 243 39.4 "PC and PS restored" center size=6.6
:::

If the interrupt arrives during instruction i:

1. The processor finishes instruction i.
2. It loads the PC with the address of the first instruction of the ISR. Before that, the present PC, which points to **instruction i + 1**, is saved, usually on the processor stack.
3. It informs the device that its request has been recognized, with the **interrupt-acknowledge** signal or by an access to a data or status register of the device. The device then removes its request.
4. The ISR is executed.
5. A **return-from-interrupt** instruction at the end of the ISR loads the PC with the saved address, and execution goes on at instruction i + 1.

| Point | Subroutine | Interrupt-service routine |
|---|---|---|
| Started by | A Call instruction in the program | A signal from a device, at any time |
| Relation to the program | Does a job for the calling program | May have nothing to do with the interrupted program |
| Saved | PC (other registers if needed) | PC, **status register** and all registers it will use |
| Ends with | Return | Return-from-interrupt |

The condition codes and the registers used by both programs must be saved, because the interrupted program must not notice the break. Most processors save only the PC and the status register automatically. The ISR saves any other registers it uses. Saving takes time and adds to the **interrupt latency**: the delay between the arrival of a request and the start of the ISR. Some computers have a second set of registers for the ISRs, which avoids saving.

Interrupts are also used in operating systems and in **real-time processing**, where a control program must respond to an outside event within a fixed time.

## 4.2.1 Interrupt hardware

Several devices can request an interrupt over **one line**. Each device is connected to the line through a **switch to ground**. To request an interrupt, a device closes its switch.

:::fig Interrupt hardware: an open-drain bus line shared by the devices
type: draw
size: 460 147
line 135 89.6 425 89.6 navy
text 300 94 "interrupt-request line (active when low)" center italic size=6.8
poly 20 51.6 90 51.6 90 107.6 20 107.6 thin fill=pink
text 55 76.9 "Processor" center bold size=7.6
poly 131 95.6 131 83.6 119 89.6 fill=blue
circle 116.7 89.6 2.3 thin fill=white
line 114.4 89.6 90 89.6 navy
text 103 94 "INTR" center bold size=7
line 131 89.6 136 89.6 navy
line 165 89.6 165 101.6 navy
poly 160 101.6 170 101.6 170 123.6 160 123.6 thin fill=cream
line 165 123.6 165 131.6 navy
text 173 110 "R (pull-up)" left size=7
text 165 135 "Vdd" center bold size=7.2
dot 165 89.6
dot 215 89.6
line 215 89.6 215 71.6 navy
line 215 71.6 224 55.6 thick
line 215 53.6 215 39.6 navy
line 208 39.6 222 39.6 navy
line 210.5 36.6 219.5 36.6 navy
line 213 33.6 217 33.6 navy
circle 215 71.6 1.6 thin fill=white
circle 215 53.6 1.6 thin fill=white
text 215 20 "INTR1" center bold size=7.2
dot 290 89.6
line 290 89.6 290 71.6 navy
line 290 71.6 299 55.6 thick
line 290 53.6 290 39.6 navy
line 283 39.6 297 39.6 navy
line 285.5 36.6 294.5 36.6 navy
line 288 33.6 292 33.6 navy
circle 290 71.6 1.6 thin fill=white
circle 290 53.6 1.6 thin fill=white
text 290 20 "INTR2" center bold size=7.2
dot 395 89.6
line 395 89.6 395 71.6 navy
line 395 71.6 404 55.6 thick
line 395 53.6 395 39.6 navy
line 388 39.6 402 39.6 navy
line 390.5 36.6 399.5 36.6 navy
line 393 33.6 397 33.6 navy
circle 395 71.6 1.6 thin fill=white
circle 395 53.6 1.6 thin fill=white
text 395 20 "INTRn" center bold size=7.2
text 342 61 "..." center bold size=10
text 300 7 "each device closes its switch to request an interrupt" center italic size=6.8
:::

- If all the requests INTR_{1} to INTR_{n} are inactive (0), all the switches are open and the line is at V_{dd}. This is the inactive state.
- If any device closes its switch, the voltage on the line drops to 0, and the request signal INTR received by the processor goes to 1.

So INTR is the **logical OR** of the requests: **INTR = INTR_{1} + INTR_{2} + ... + INTR_{n}**. The line itself carries the complement of INTR, because it is active when low.

The gates that drive the line are **open-collector** (bipolar) or **open-drain** (MOS) gates. Their output is like a switch to ground that is open when the input is 0 and closed when it is 1. The resistor R is a **pull-up resistor**: it pulls the line up to the high voltage when all the switches are open.

## 4.2.2 Enabling and disabling interrupts

An interrupt can arrive at any time and change the order of events. Sometimes this must be prevented, for example while the program is changing data that the ISR also uses. So a processor has means to **enable and disable interrupts**, such as the `Interrupt-enable` and `Interrupt-disable` instructions.

There is one more problem. When a device sends a request, the signal **stays active** until the processor accepts it. So it is still active while the ISR runs. It must not cause a **second interruption** by the same request; otherwise the processor would enter an endless loop. There are three ways to prevent this:

1. **The processor hardware ignores the interrupt-request line until the first instruction of the ISR has been completed.** The first instruction of the ISR is then an Interrupt-disable, and the last one before Return is an Interrupt-enable. The hardware also completes the Return before another interruption is allowed.
2. **The processor disables interrupts automatically** before starting the ISR. The PC and the processor status (PS) register are saved on the stack. One bit of the PS, the **interrupt-enable bit**, shows whether interrupts are enabled. The processor clears it before the ISR starts. When Return-from-interrupt restores the old PS, the bit is 1 again.
3. **Edge-triggered line.** The interrupt-handling circuit responds only to the **leading edge** of the request signal. So a request that stays active gives only one interruption.

**Sequence of events for a single device:**

1. The device raises an interrupt request.
2. The processor interrupts the program that is being executed.
3. Interrupts are disabled by changing the control bits in the PS (except with an edge-triggered line).
4. The device is informed that its request has been recognized, and it deactivates the request signal.
5. The action requested by the interrupt is performed by the ISR.
6. Interrupts are enabled and execution of the interrupted program is resumed.

## 4.2.3 Handling multiple devices

Several devices that can send interrupts are connected to the processor. They work independently, so there is no fixed order of the requests. Four questions arise:

1. How can the processor recognize the device that requests the interrupt?
2. Different devices need different service routines. How does the processor find the starting address of the right one?
3. Should a device be allowed to interrupt the processor while another interrupt is being serviced?
4. What should be done with two or more requests that arrive at the same time?

### (a) Polling

When a device raises a request, it sets one bit of its **status register**, the **IRQ bit**, to 1. The simplest way to find the device is that the ISR **polls** all the devices on the bus. The first device found with its IRQ bit set is serviced. Polling is easy, but time is lost in asking devices that have not requested any service.

### (b) Vectored interrupts

To save the time of polling, a requesting device **identifies itself directly** to the processor. It sends a special code over the bus, usually 4 to 8 bits long. The code may be the starting address of the ISR, or a number that points to a location in a table in memory where this address is stored. The location pointed to holds the **interrupt vector**: the new value of the PC, and often a new value of the processor status register.

The device may put its code on the data bus only when the processor is ready to receive it. The processor may have to finish an instruction, or interrupts may be disabled. When it is ready it activates the **interrupt-acknowledge line, INTA**. The device then sends its vector code and turns off the INTR signal.

### (c) Interrupt nesting

If interrupts are disabled during an ISR, a request from another device has to wait until the ISR is finished. ISRs are usually short, so this delay is acceptable for simple devices. But some devices cannot wait. A **real-time clock**, for example, interrupts at regular intervals, and a late response would lose a tick.

So the I/O devices are arranged in a **priority structure**. A request from a **high-priority** device is accepted while the processor is servicing a request from a lower-priority device. The processor has a **priority level** that can be changed by the program. It is the priority of the program being executed, and it is stored in a few bits of the PS register. The processor accepts interrupts only from devices whose priority is **higher than its own**. When an ISR starts, the processor priority is raised to that of the device. This stops requests from devices of the same or lower priority.

The bits of the PS can be changed only by **privileged instructions**, which can be executed only in the **supervisor mode** (by the operating system). A user program that tries it causes a **privilege exception**.

A simple way is to use a **separate interrupt-request and acknowledge line for each device**. Each request line has a different priority. The requests go to a **priority arbitration circuit** in the processor, and a request is accepted only if its level is higher than the level in the PS.

:::fig Priority structure with separate request and acknowledge lines
type: draw
size: 460 138
poly 28 8 104 8 104 132 28 132 thin fill=pink
text 66 113.4 "Processor" center bold size=7.6
poly 38 29 94 29 94 103 38 103 thin fill=cream
text 66 72.1 "Priority" center bold size=7
text 66 63.5 "arbitration" center bold size=7
text 66 54.9 "circuit" center bold size=7
poly 145 7 215 7 215 33 145 33 thin fill=blue
text 180 17.3 "Device 1" center bold size=7.4
poly 240 7 310 7 310 33 240 33 thin fill=blue
text 275 17.3 "Device 2" center bold size=7.4
poly 360 7 430 7 430 33 360 33 thin fill=blue
text 395 17.3 "Device p" center bold size=7.4
arrow 166 98 95 98 navy
line 166 98 166 33 navy
text 120 99.9 "INTR1" center size=6
line 94 60 194 60 navy
arrow 194 60 194 34 navy
text 136 61.9 "INTA1 to INTAp" center size=6
arrow 261 86 95 86 navy
line 261 86 261 33 navy
text 120 87.9 "INTR2" center size=6
line 94 52 289 52 navy
arrow 289 52 289 34 navy
arrow 381 74 95 74 navy
line 381 74 381 33 navy
text 120 75.9 "INTRp" center size=6
line 94 44 409 44 navy
arrow 409 44 409 34 navy
text 335 17.4 "..." center bold size=10
:::

:::note Example 1 (interrupt nesting)
Three devices have the priorities: disk 3, printer 2, keyboard 1. The main program runs at level 0. The printer requests at t = 10, the disk at t = 15 and the keyboard at t = 20. The printer routine needs 20 time units, the disk routine 10 and the keyboard routine 5. Find when each runs, ignoring the overhead.
t = 10: printer (2 > 0) starts. t = 15: disk (3 > 2) interrupts the printer routine and runs until t = 25. t = 20: the keyboard (1) must wait.
t = 25: the printer routine goes on. It has done 5 units and needs 15 more, so it ends at t = 40.
t = 40: the keyboard routine runs until t = 45. Then the main program goes on.
:::

:::fig Interrupt nesting in Example 1 (red arrows: requests)
type: draw
size: 460 118.6
text 56 96 "Disk (3)" right bold size=7
line 60 89.6 430 89.6 cons
text 56 72 "Printer (2)" right bold size=7
line 60 65.6 430 65.6 cons
text 56 48 "Keyboard (1)" right bold size=7
line 60 41.6 430 41.6 cons
text 56 24 "Main (0)" right bold size=7
line 60 17.6 430 17.6 cons
poly 60 19.6 134 19.6 134 33.6 60 33.6 thin fill=grey
poly 134 67.6 171 67.6 171 81.6 134 81.6 thin fill=blue
poly 171 91.6 245 91.6 245 105.6 171 105.6 thin fill=pink
poly 245 67.6 356 67.6 356 81.6 245 81.6 thin fill=blue
poly 356 43.6 393 43.6 393 57.6 356 57.6 thin fill=green
poly 393 19.6 430 19.6 430 33.6 393 33.6 thin fill=grey
text 60 7 "0" center size=6.4
text 134 7 "10" center size=6.4
text 171 7 "15" center size=6.4
text 208 7 "20" center size=6.4
text 245 7 "25" center size=6.4
text 356 7 "40" center size=6.4
text 393 7 "45" center size=6.4
text 430 7 "50" center size=6.4
arrow 134 88.6 134 82.6 red
arrow 171 112.6 171 106.6 red
arrow 208 61.6 208 51.6 red
text 213 51 "request waits" left italic size=6.2
text 439 7 "time" left italic size=6.6
:::

### (d) Simultaneous requests

If two or more requests arrive at the same time, the processor must decide which one to service first.

- With **separate lines** the priority circuit simply accepts the request with the highest priority.
- With **polling** the priority is given by the order in which the devices are polled.
- With **vectored interrupts** only one device may send its code. This is done with a **daisy chain**.

**Daisy chain:** the interrupt-request line INTR is common to all the devices. The acknowledge line INTA is connected **from one device to the next**. When several devices raise a request, the processor responds by setting INTA to 1. Device 1 receives it first. If device 1 does not need service, it passes the signal on to device 2. If device 1 has a request, it **blocks** the signal and puts its code on the data lines. So **the device that is electrically closest to the processor has the highest priority**.

:::fig Daisy chain of the acknowledge signal
type: draw
size: 460 99.6
poly 25 9.6 95 9.6 95 93.6 25 93.6 thin fill=pink
text 60 48.9 "Processor" center bold size=7.6
poly 138 21.6 202 21.6 202 49.6 138 49.6 thin fill=blue
text 170 32.9 "Device 1" center bold size=7.4
poly 233 21.6 297 21.6 297 49.6 233 49.6 thin fill=blue
text 265 32.9 "Device 2" center bold size=7.4
poly 363 21.6 427 21.6 427 49.6 363 49.6 thin fill=blue
text 395 32.9 "Device n" center bold size=7.4
line 95 79.6 430 79.6 navy
text 114 83 "INTR" center bold size=7
line 170 49.6 170 79.6 navy
dot 170 79.6
line 265 49.6 265 79.6 navy
dot 265 79.6
line 395 49.6 395 79.6 navy
dot 395 79.6
arrow 95 35.6 137 35.6 navy
text 114 39 "INTA" center bold size=7
arrow 202 35.6 232 35.6 navy
arrow 297 35.6 318 35.6 navy
text 330 33 "..." center bold size=10
arrow 342 35.6 362 35.6 navy
text 170 7 "highest priority" center italic size=6.8
text 395 7 "lowest priority" center italic size=6.8
:::

The daisy chain needs few wires. The scheme with separate lines gives different priority levels. The two are combined in **priority groups**: devices are organized in groups, each group is connected at a different priority level, and within a group the devices form a daisy chain. This is used in many computers.

:::fig Priority groups: a daisy chain at each priority level
type: draw
size: 460 153
poly 28 7 104 7 104 147 28 147 thin fill=pink
text 66 134.4 "Processor" center bold size=7.6
poly 38 25 94 25 94 121 38 121 thin fill=cream
text 66 79.1 "Priority" center bold size=7
text 66 70.5 "arbitration" center bold size=7
text 66 61.9 "circuit" center bold size=7
line 94 127 420 127 navy
text 122 129.4 "INTR1" center size=6.4
poly 170 89 230 89 230 113 170 113 thin fill=blue
text 200 98.4 "Device" center bold size=7.2
line 200 113 200 127 navy
dot 200 127
arrow 94 101 169 101 navy
poly 260 89 320 89 320 113 260 113 thin fill=blue
text 290 98.4 "Device" center bold size=7.2
line 290 113 290 127 navy
dot 290 127
arrow 230 101 259 101 navy
poly 350 89 410 89 410 113 350 113 thin fill=blue
text 380 98.4 "Device" center bold size=7.2
line 380 113 380 127 navy
dot 380 127
arrow 320 101 349 101 navy
text 122 103.4 "INTA1" center size=6.4
text 414 98.4 "group 1" left italic size=7
line 94 55 420 55 navy
text 122 57.4 "INTRp" center size=6.4
poly 170 17 230 17 230 41 170 41 thin fill=blue
text 200 26.4 "Device" center bold size=7.2
line 200 41 200 55 navy
dot 200 55
arrow 94 29 169 29 navy
poly 260 17 320 17 320 41 260 41 thin fill=blue
text 290 26.4 "Device" center bold size=7.2
line 290 41 290 55 navy
dot 290 55
arrow 230 29 259 29 navy
poly 350 17 410 17 410 41 350 41 thin fill=blue
text 380 26.4 "Device" center bold size=7.2
line 380 41 380 55 navy
dot 380 55
arrow 320 29 349 29 navy
text 122 31.4 "INTAp" center size=6.4
text 414 26.4 "group p" left italic size=7
text 290 64.4 "..." center bold size=10
:::

:::note Example 2 (load on the processor)
A device sends 8000 characters in a second, and each one causes an interrupt. The ISR needs 4 µs and saving and restoring the registers 1 µs. Which part of the processor time is used?
In one second: 8000 × (4 + 1) µs = 40 000 µs = 0.04 s, that is **4%** of the time. The other 96% is free for other programs. With polling the processor would be fully busy.
:::

# 4.3 Direct Memory Access (DMA)

With program-controlled I/O or interrupts, several instructions are executed for **each word** that is moved: reading the status, moving the data, increasing the memory address, counting the words. For a large block at high speed this is too much overhead.

**Direct memory access** allows the transfer of a block of data **directly between an external device and the main memory**, without continuous intervention by the processor. The transfers are done by a control circuit in the I/O interface, the **DMA controller**. For each word it provides the memory address and all the bus signals, increases the address, and counts the transfers.

To start a transfer, the processor sends to the controller:

- the **starting address** in memory,
- the **number of words** in the block,
- the **direction** of the transfer.

The controller then does the transfer. When the whole block has been moved, it informs the processor by an **interrupt signal**. While the DMA is going on, the program that asked for it cannot continue, but the processor can execute **another program**. The operating system arranges this.

## 4.3.1 Registers of a DMA controller

:::fig Registers in a DMA interface
type: draw
size: 460 105.4
text 80 79.4 "Status and control" right bold size=7.2
poly 100 73 126 73 126 91 100 91 thin fill=pink
text 113 79.5 "IRQ" center bold size=7
poly 126 73 152 73 152 91 126 91 thin fill=cream
text 139 79.5 "IE" center bold size=7
poly 152 73 372 73 372 91 152 91 thin fill=white
poly 372 73 398 73 398 91 372 91 thin fill=green
text 385 79.7 "Done" center bold size=6.4
poly 398 73 424 73 424 91 398 91 thin fill=blue
text 411 79.6 "R/W" center bold size=6.6
text 113 93.4 "31" center size=6.4
text 139 93.4 "30" center size=6.4
text 385 93.4 "1" center size=6.4
text 411 93.4 "0" center size=6.4
text 80 43.4 "Starting address" right bold size=7.2
poly 100 37 424 37 424 55 100 55 thin fill=blue
text 262 43.5 "memory address of the next word" center size=7
text 80 13.4 "Word count" right bold size=7.2
poly 100 7 424 7 424 25 100 25 thin fill=cream
text 262 13.5 "number of words still to be moved" center size=7
:::

| Bit | Meaning |
|---|---|
| **R/W** | Direction. 1 = read: data goes from the memory to the device. 0 = write: from the device to the memory |
| **Done** | 1 when the block has been transferred and the controller is ready for a new command |
| **IE** (bit 30) | Interrupt enable: the controller raises an interrupt after the transfer |
| **IRQ** (bit 31) | 1 when the controller has requested an interrupt |

## 4.3.2 DMA controllers in a computer system

:::fig Use of DMA controllers in a computer system
type: draw
size: 460 150
line 30 90 430 90 navy thick
text 400 94.4 "system bus" left italic size=6.6
poly 70 116 150 116 150 144 70 144 thin fill=pink
text 110 127.3 "Processor" center bold size=7.6
poly 110 116 117 108.3 113.5 108.3 113.5 99.7 117 99.7 110 92 103 99.7 106.5 99.7 106.5 108.3 103 108.3 thin fill=grey
poly 245 116 335 116 335 144 245 144 thin fill=cream
text 290 127.3 "Main memory" center bold size=7.6
poly 290 116 297 108.3 293.5 108.3 293.5 99.7 297 99.7 290 92 283 99.7 286.5 99.7 286.5 108.3 283 108.3 thin fill=grey
poly 36 40 114 40 114 68 36 68 thin fill=blue
text 75 55.8 "Disk/DMA" center bold size=7
text 75 47.2 "controller" center bold size=7
poly 75 68 68 75.7 71.5 75.7 71.5 80.3 68 80.3 75 88 82 80.3 78.5 80.3 78.5 75.7 82 75.7 thin fill=grey
poly 146 40 224 40 224 68 146 68 thin fill=blue
text 185 55.8 "DMA" center bold size=7
text 185 47.2 "controller" center bold size=7
poly 185 68 178 75.7 181.5 75.7 181.5 80.3 178 80.3 185 88 192 80.3 188.5 80.3 188.5 75.7 192 75.7 thin fill=grey
poly 246 40 324 40 324 68 246 68 thin fill=blue
text 285 55.8 "Printer" center bold size=7
text 285 47.2 "interface" center bold size=7
poly 285 68 278 75.7 281.5 75.7 281.5 80.3 278 80.3 285 88 292 80.3 288.5 80.3 288.5 75.7 292 75.7 thin fill=grey
poly 346 40 424 40 424 68 346 68 thin fill=blue
text 385 55.8 "Keyboard" center bold size=7
text 385 47.2 "interface" center bold size=7
poly 385 68 378 75.7 381.5 75.7 381.5 80.3 378 80.3 385 88 392 80.3 388.5 80.3 388.5 75.7 392 75.7 thin fill=grey
poly 26 7 70 7 70 25 26 25 thin fill=grey
text 48 13.5 "Disk" center size=7
poly 80 7 124 7 124 25 80 25 thin fill=grey
text 102 13.5 "Disk" center size=7
line 60 40 52 25 navy
line 90 40 98 25 navy
poly 150 7 220 7 220 25 150 25 thin fill=grey
text 185 13.5 "Network" center size=7
line 185 40 185 25 navy
poly 255 7 315 7 315 25 255 25 thin fill=grey
text 285 13.5 "Printer" center size=7
line 285 40 285 25 navy
poly 355 7 415 7 415 25 355 25 thin fill=grey
text 385 13.5 "Keyboard" center size=7
line 385 40 385 25 navy
:::

A DMA controller connects a high-speed network to the bus. The **disk controller**, which controls two disks, also has DMA capability and provides **two DMA channels**: it can do two independent operations, as if each disk had its own controller. The registers for the memory address, the word count and so on are then doubled.

**To start a DMA transfer** from the memory to one of the disks, a program writes the address and the word count into the registers of that channel of the disk controller, and gives it the information about the place on the disk. When the transfer is over, the **Done** bit is set, and if IE is set the controller sends an interrupt request.

## 4.3.3 Cycle stealing and burst mode

Memory accesses by the processor and by the DMA controllers are **interwoven**. DMA requests always have **higher priority** than processor requests, and high-speed devices such as disks get the top priority.

- **Cycle stealing:** the processor starts most of the memory access cycles. The DMA controller takes ("steals") a memory cycle from the processor now and then to move one word.
- **Block or burst mode:** the DMA controller gets **exclusive access** to the main memory and moves a whole block without interruption.

Most controllers have a **data storage buffer**. For example, a network interface reads a block from the main memory in a burst into its buffer, at the speed of the memory and the bus, and then sends it at the speed of the network.

:::note Example 3 (why DMA is needed)
A disk delivers 40 MB in a second (40 × 10^{6} bytes). (a) If every 4-byte word caused an interrupt that takes 0.5 µs, how much processor time would be needed? (b) With DMA in blocks of 4096 bytes, the start and the final interrupt take 2 µs per block. How much is needed now?
(a) Words in a second = 40 × 10^{6}/4 = 10^{7}. Time = 10^{7} × 0.5 µs = **5 s for each second of transfer**. This is impossible.
(b) Blocks in a second = 40 × 10^{6}/4096 = 9766. Time = 9766 × 2 µs = 0.0195 s, that is only **about 2%**.
:::

# 4.4 Bus Arbitration

A conflict may arise if the processor and a DMA controller, or two DMA controllers, try to use the bus at the same time. The device that is allowed to start data transfers on the bus at a given time is the **bus master**. When the present master gives up the bus, another device can become the master. **Bus arbitration** is the process by which the next bus master is selected and bus mastership is transferred to it. It uses a priority system.

- **Centralized arbitration:** a **single bus arbiter** does the arbitration.
- **Distributed arbitration:** all the devices take part in selecting the next master.

## 4.4.1 Centralized arbitration

The bus arbiter may be the processor or a separate unit. Normally the processor is the bus master, unless it grants the bus to a DMA controller.

:::fig Centralized bus arbitration with a daisy chain
type: draw
size: 460 110.4
poly 23 7 97 7 97 103 23 103 thin fill=pink
text 60 52.3 "Processor" center bold size=7.6
poly 172 16 258 16 258 50 172 50 thin fill=blue
text 215 34.6 "DMA" center bold size=7.4
text 215 26 "controller 1" center bold size=7.4
poly 307 16 393 16 393 50 307 50 thin fill=blue
text 350 34.6 "DMA" center bold size=7.4
text 350 26 "controller 2" center bold size=7.4
line 97 95 430 95 navy
text 118 98.4 "BBSY" center bold size=7
line 97 77 430 77 navy
text 116 80.4 "BR" center bold size=7
line 199 50 199 95 navy
dot 199 95
line 231 50 231 77 navy
dot 231 77
line 334 50 334 95 navy
dot 334 95
line 366 50 366 77 navy
dot 366 77
arrow 97 33 171 33 navy
text 134 36.4 "BG1" center bold size=7
arrow 258 33 306 33 navy
text 282 36.4 "BG2" center bold size=7
arrow 393 33 424 33 navy
:::

1. A DMA controller that needs the bus activates the **Bus-Request line, BR**. It is an open-drain line: the signal on it is the logical OR of the requests from all the devices.
2. The processor activates the **Bus-Grant signal, BG1**. It tells the DMA controllers that they may use the bus when it becomes free. This signal goes through all the controllers in a **daisy chain**. If controller 1 is requesting the bus, it blocks the signal. Otherwise it passes the grant on as BG2.
3. The present bus master shows that it is using the bus by activating the **Bus-Busy line, BBSY**, also open-drain. After it has received the grant, a DMA controller **waits until BBSY becomes inactive**, then takes over the bus. It activates BBSY so that no other device uses the bus at the same time.

:::fig Transfer of bus mastership to DMA controller 2 and back
type: draw
size: 460 125.6
pline 110.0 107.6 124.1 107.6 124.1 107.6 138.2 107.6 138.2 119.6 152.3 119.6 152.3 119.6 166.4 119.6 166.4 119.6 180.5 119.6 180.5 119.6 194.5 119.6 194.5 119.6 208.6 119.6 208.6 119.6 222.7 119.6 222.7 119.6 236.8 119.6 236.8 119.6 250.9 119.6 250.9 119.6 265.0 119.6 265.0 107.6 279.1 107.6 279.1 107.6 293.2 107.6 293.2 107.6 307.3 107.6 307.3 107.6 321.4 107.6 321.4 107.6 335.5 107.6 335.5 107.6 349.5 107.6 349.5 107.6 363.6 107.6 363.6 107.6 377.7 107.6 377.7 107.6 391.8 107.6 391.8 107.6 405.9 107.6 405.9 107.6 420.0 107.6 navy
text 104 111 "BR" right bold size=7.4
pline 110.0 86.6 124.1 86.6 124.1 86.6 138.2 86.6 138.2 86.6 152.3 86.6 152.3 86.6 166.4 86.6 166.4 98.6 180.5 98.6 180.5 98.6 194.5 98.6 194.5 98.6 208.6 98.6 208.6 98.6 222.7 98.6 222.7 98.6 236.8 98.6 236.8 98.6 250.9 98.6 250.9 98.6 265.0 98.6 265.0 98.6 279.1 98.6 279.1 86.6 293.2 86.6 293.2 86.6 307.3 86.6 307.3 86.6 321.4 86.6 321.4 86.6 335.5 86.6 335.5 86.6 349.5 86.6 349.5 86.6 363.6 86.6 363.6 86.6 377.7 86.6 377.7 86.6 391.8 86.6 391.8 86.6 405.9 86.6 405.9 86.6 420.0 86.6 navy
text 104 90 "BG1" right bold size=7.4
pline 110.0 65.6 124.1 65.6 124.1 65.6 138.2 65.6 138.2 65.6 152.3 65.6 152.3 65.6 166.4 65.6 166.4 65.6 180.5 65.6 180.5 77.6 194.5 77.6 194.5 77.6 208.6 77.6 208.6 77.6 222.7 77.6 222.7 77.6 236.8 77.6 236.8 77.6 250.9 77.6 250.9 77.6 265.0 77.6 265.0 77.6 279.1 77.6 279.1 77.6 293.2 77.6 293.2 65.6 307.3 65.6 307.3 65.6 321.4 65.6 321.4 65.6 335.5 65.6 335.5 65.6 349.5 65.6 349.5 65.6 363.6 65.6 363.6 65.6 377.7 65.6 377.7 65.6 391.8 65.6 391.8 65.6 405.9 65.6 405.9 65.6 420.0 65.6 navy
text 104 69 "BG2" right bold size=7.4
pline 110.0 56.6 124.1 56.6 124.1 56.6 138.2 56.6 138.2 56.6 152.3 56.6 152.3 56.6 166.4 56.6 166.4 56.6 180.5 56.6 180.5 56.6 194.5 56.6 194.5 56.6 208.6 56.6 208.6 56.6 222.7 56.6 222.7 44.6 236.8 44.6 236.8 44.6 250.9 44.6 250.9 56.6 265.0 56.6 265.0 56.6 279.1 56.6 279.1 56.6 293.2 56.6 293.2 56.6 307.3 56.6 307.3 56.6 321.4 56.6 321.4 56.6 335.5 56.6 335.5 56.6 349.5 56.6 349.5 56.6 363.6 56.6 363.6 44.6 377.7 44.6 377.7 44.6 391.8 44.6 391.8 56.6 405.9 56.6 405.9 56.6 420.0 56.6 navy
text 104 48 "BBSY" right bold size=7.4
poly 110 15.6 222.7 15.6 222.7 29.6 110 29.6 thin fill=pink
text 166.4 20.1 "Processor" center size=7
poly 250.9 15.6 363.6 15.6 363.6 29.6 250.9 29.6 thin fill=blue
text 307.3 20.1 "DMA controller 2" center size=7
poly 391.8 15.6 420 15.6 420 29.6 391.8 29.6 thin fill=pink
text 104 20 "Bus master" right bold size=7.4
arrow 424 22.6 438 22.6 thin
text 405.9 7 "Processor" center size=6.4
:::

The signals are drawn high when they are active. In the figure, DMA controller 2 asks for the bus, gets the grant through controller 1, waits for the end of the present transfer, uses the bus and releases it. Then the processor becomes the master again.

If there are several request and grant pairs, different **priority schemes** can be used. In a **fixed priority** scheme BR1 has the top priority, BR2 the next, and so on. In a **rotating priority** scheme the line that was served last gets the lowest priority.

## 4.4.2 Distributed arbitration

All the devices that wait for the bus have **equal responsibility** for the arbitration. There is no central arbiter. Each device has a **4-bit identification number (ID)**. When one or more devices request the bus, they activate the **Start-Arbitration** signal and place their IDs on **four open-collector lines, ARB0 to ARB3**. The device with the **highest ID** wins.

:::fig Distributed arbitration: device A with the ID 1001
type: draw
size: 460 154.4
line 70 131 420 131 navy
text 66 128.4 "ARB3" right bold size=7
line 70 119 420 119 navy
text 66 116.4 "ARB2" right bold size=7
line 70 107 420 107 navy
text 66 104.4 "ARB1" right bold size=7
line 70 95 420 95 navy
text 66 92.4 "ARB0" right bold size=7
poly 90 7 390 7 390 79 90 79 thin fill=grey
text 240 10.4 "interface circuit for device A" center bold size=7
dot 140 131
dot 160 131
line 140 131 140 69 navy
line 160 131 160 59 navy
poly 133 55 147 55 140 67 fill=blue
circle 140 69.2 2 thin fill=white
line 140 55 140 41 navy
text 140 32.4 "1" center bold size=7.6
arrow 160 59 160 43 navy
dot 200 119
dot 220 119
line 200 119 200 69 navy
line 220 119 220 59 navy
poly 193 55 207 55 200 67 fill=blue
circle 200 69.2 2 thin fill=white
line 200 55 200 41 navy
text 200 32.4 "0" center bold size=7.6
arrow 220 59 220 43 navy
dot 260 107
dot 280 107
line 260 107 260 69 navy
line 280 107 280 59 navy
poly 253 55 267 55 260 67 fill=blue
circle 260 69.2 2 thin fill=white
line 260 55 260 41 navy
text 260 32.4 "0" center bold size=7.6
arrow 280 59 280 43 navy
dot 320 95
dot 340 95
line 320 95 320 69 navy
line 340 95 340 59 navy
poly 313 55 327 55 320 67 fill=blue
circle 320 69.2 2 thin fill=white
line 320 55 320 41 navy
text 320 32.4 "1" center bold size=7.6
arrow 340 59 340 43 navy
text 240 22.4 "the ID bits (left) drive the lines; the lines (right) go to the comparison circuit" center size=6.2
line 70 145 420 145 navy
text 66 142.4 "Start-Arb" right bold size=7
:::

The drivers are open-collector, so if one device puts a 1 and another a 0 on the same line, the line shows the 1: each line is the **OR** of the bits. Every device compares the pattern on the lines with its own ID, starting from the **most significant bit**. If it finds a difference at some bit position, it **disables its drivers** at that position and at all lower positions, by putting 0 at their inputs.

:::note Example 4 (distributed arbitration)
Devices A, B and C have the IDs 9 (1001), 10 (1010) and 3 (0011). All request the bus together. Who gets it?
The first pattern on the lines is the OR: 1001 + 1010 + 0011 = **1011**.
**A** finds its first difference at bit 1 (it has 0, the line has 1). It switches off bits 1 and 0, and now sends 1000.
**B** finds a difference at bit 0. It switches off bit 0 and sends 1010.
**C** finds a difference at bit 3. It switches off all its bits and sends 0000.
The new pattern is 1000 + 1010 + 0000 = **1010**, which is the ID of B. **B wins the bus.**
:::

The advantage of distributed arbitration is **higher reliability**, because the operation of the bus does not depend on any single device.

| Point | Centralized | Distributed |
|---|---|---|
| Who decides | One arbiter | All the requesting devices |
| Lines | BR, BG (daisy chain), BBSY | Start-Arbitration, ARB0 to ARB3 |
| Priority | Position in the chain or the line used | Highest ID |
| Failure of the arbiter | Stops the arbitration | No single critical part |

# 4.5 Buses

The processor, the main memory and the I/O devices are connected by a **bus**. Its primary function is to give a path for the transfer of data. The bus also has the lines that are needed for interrupts and arbitration. Its lines are of three types: **data lines, address lines and control lines**.

The control lines tell whether a Read or a Write is to be done (R/W) and how large the operand is (byte, half word or word). They also carry **timing information**: they say at which times the devices may place data on the bus or take data from it.

A **bus protocol** is the set of rules that governs the behaviour of the devices connected to the bus: when to place information on it, when to assert control signals, and so on. In every transfer one device is the **master (initiator)**: it starts the transfer by sending the Read or Write command. The device that it addresses is the **slave (target)**.

The schemes for the timing of transfers are of two kinds: **synchronous** and **asynchronous**.

## 4.5.1 Synchronous bus

In a synchronous bus all the devices take their timing from a **common clock line**. Equally spaced pulses on this line define equal time intervals. In the simplest form one interval is a **bus cycle**, in which one transfer takes place.

:::fig Timing of an input transfer on a synchronous bus
type: draw
size: 450 124
line 120 16 120 118 dash
text 120 7.4 "t_{0}" center italic size=7.2
line 250 16 250 108 dash
text 250 7.4 "t_{1}" center italic size=7.2
line 380 16 380 118 dash
text 380 7.4 "t_{2}" center italic size=7.2
text 100 95.4 "Bus clock" right bold size=7
pline 106.0 92.0 120.0 92.0 124.0 104.0 250.0 104.0 254.0 92.0 380.0 92.0 384.0 104.0 420.0 104.0 navy
text 100 73.4 "Address" right bold size=7
text 100 59.4 "and command" right size=6.8
line 106 72 126 72 navy
poly 126 72 130 78 384 78 388 72 384 66 130 66 thin fill=cream
text 257 69.4 "address, mode, size" center size=6.8
line 388 72 420 72 navy
text 100 35.4 "Data" right bold size=7
line 106 38 276 38 navy
poly 276 38 280 44 386 44 390 38 386 32 280 32 thin fill=cream
text 333 35.4 "data" center size=6.8
line 390 38 420 38 navy
arrow 140 116 120 116 navy
arrow 360 116 380 116 navy
text 250 113.4 "bus cycle" center italic size=7
line 140 116 226 116 navy
line 274 116 360 116 navy
:::

**Sequence of an input (Read) transfer:**

1. At time **t_{0}** the master places the address on the address lines and the command on the control lines.
2. The information travels over the bus. Each device decodes the address. Only the addressed slave responds.
3. At time **t_{1}** the slave places the requested data on the data lines.
4. At time **t_{2}**, the end of the cycle, the master **strobes** (loads) the data into its input buffer.

For an **output (Write) transfer** the master places the data on the bus together with the address and the command at t_{0}. At t_{2} the slave strobes the data into its buffer.

**How long must the intervals be?**

- **t_{1} − t_{0}** must be longer than the maximum propagation delay between two devices on the bus plus the time that all the devices need to decode the address and the command.
- **t_{2} − t_{1}** must be longer than the maximum propagation delay on the bus plus the set-up time of the input buffer register of the master.

A real signal does not appear at all places at the same moment. The next figure shows what the master sees and what the slave sees. The address leaves the master at t_{AM} and reaches the slave at t_{AS}. The data leave the slave at t_{DS} and reach the master at t_{DM}.

:::fig The same transfer with the delays of the bus
type: draw
size: 450 182
line 110 12 110 176 dash
text 110 3.4 "t_{0}" center italic size=7.2
line 250 12 250 176 dash
text 250 3.4 "t_{1}" center italic size=7.2
line 390 12 390 176 dash
text 390 3.4 "t_{2}" center italic size=7.2
text 92 163.4 "Bus clock" right bold size=7
pline 98.0 160.0 110.0 160.0 114.0 172.0 250.0 172.0 254.0 160.0 390.0 160.0 394.0 172.0 425.0 172.0 navy
text 102 143.4 "Seen by the master" right italic size=7
text 102 73.4 "Seen by the slave" right italic size=7
text 92 125.4 "Address" right bold size=7
line 98 128 126 128 navy
poly 126 128 130 134 400 134 404 128 400 122 130 122 thin fill=cream
text 265 125.4 "address and command" center size=6.8
line 404 128 425 128 navy
text 92 101.4 "Data" right bold size=7
line 98 104 330 104 navy
poly 330 104 334 110 414 110 418 104 414 98 334 98 thin fill=cream
text 374 101.4 "data" center size=6.8
text 92 55.4 "Address" right bold size=7
line 98 58 160 58 navy
poly 160 58 164 64 421 64 425 58 421 52 164 52 thin fill=cream
text 292.5 55.4 "address and command" center size=6.8
text 92 31.4 "Data" right bold size=7
line 98 34 290 34 navy
poly 290 34 294 40 408 40 412 34 408 28 294 28 thin fill=cream
text 351 31.4 "data" center size=6.8
line 412 34 425 34 navy
line 126 116 126 110 thin
text 128 107.4 "t_{AM}" left size=7
text 160 42.4 "t_{AS}" left size=7
text 290 17.4 "t_{DS}" center size=7
text 330 87.4 "t_{DM}" center size=7
:::

The simple scheme has **two disadvantages**. The clock period must fit the **slowest device**, so all devices must work at the speed of the slowest one. And the master has no way to know whether the addressed device has really responded.

## 4.5.2 Transfers over several clock cycles

Most buses have a control line on which the **slave responds**. A high-frequency clock is used, and one transfer takes several clock cycles. The number of cycles may differ from one device to another.

:::fig An input transfer over several clock cycles
type: draw
size: 450 130
line 110 12 110 126 dash
line 188 12 188 126 dash
line 266 12 266 126 dash
line 344 12 344 126 dash
line 422 12 422 126 dash
text 149 119.4 "1" center bold size=7.4
text 227 119.4 "2" center bold size=7.4
text 305 119.4 "3" center bold size=7.4
text 383 119.4 "4" center bold size=7.4
text 94 103.4 "Clock" right bold size=7
pline 100.0 100.0 110.0 100.0 114.0 112.0 149.0 112.0 153.0 100.0 188.0 100.0 192.0 112.0 227.0 112.0 231.0 100.0 266.0 100.0 270.0 112.0 305.0 112.0 309.0 100.0 344.0 100.0 348.0 112.0 383.0 112.0 387.0 100.0 422.0 100.0 426.0 112.0 430.0 112.0 navy
text 94 79.4 "Address" right bold size=7
line 100 82 118 82 navy
poly 118 82 122 88 194 88 198 82 194 76 122 76 thin fill=cream
text 158 79.4 "address" center size=6.8
line 198 82 430 82 navy
text 94 59.4 "Command" right bold size=7
line 100 62 118 62 navy
poly 118 62 122 68 194 68 198 62 194 56 122 56 thin fill=cream
text 158 59.4 "Read" center size=6.8
line 198 62 430 62 navy
text 94 39.4 "Data" right bold size=7
line 100 42 274 42 navy
poly 274 42 278 48 348 48 352 42 348 36 278 36 thin fill=cream
text 313 39.4 "data" center size=6.8
line 352 42 430 42 navy
text 94 17.4 "Slave-ready" right bold size=7
pline 100.0 14.0 274.0 14.0 278.0 26.0 352.0 26.0 356.0 14.0 430.0 14.0 navy
:::

- **Cycle 1:** the master sends the address and the command. The slave receives and decodes them.
- **Cycle 2:** the slave starts to access the requested data.
- **Cycle 3:** the data are ready and are placed on the bus. At the same time the slave asserts **Slave-ready**. The master strobes the data at the end of this cycle.
- **Cycle 4:** the slave removes its signals. The master may already send a new address.

Slave-ready is an **acknowledgement**: it tells the master that valid data have been sent. A slow slave delays this signal and so makes the transfer longer. If no slave responds within a maximum number of cycles, the master aborts the operation. This happens when an address is wrong or a device is faulty.

## 4.5.3 Asynchronous bus

An asynchronous bus has **no common clock**. The transfer is controlled by a **handshake** between the master and the slave with two timing lines: **Master-ready** and **Slave-ready**.

:::fig Handshake on an asynchronous bus: input transfer
type: draw
size: 450 126
line 120 14 120 120 dash
text 120 5.4 "t_{0}" center italic size=7.2
line 160 14 160 120 dash
text 160 5.4 "t_{1}" center italic size=7.2
line 236 14 236 120 dash
text 236 5.4 "t_{2}" center italic size=7.2
line 300 14 300 120 dash
text 300 5.4 "t_{3}" center italic size=7.2
line 352 14 352 120 dash
text 352 5.4 "t_{4}" center italic size=7.2
line 392 14 392 120 dash
text 392 5.4 "t_{5}" center italic size=7.2
text 106 103.4 "Address" right bold size=7
text 106 94.4 "and command" right size=6.6
line 110 106 120 106 navy
poly 120 106 124 112 392 112 396 106 392 100 124 100 thin fill=cream
text 258 103.4 "valid" center size=6.8
line 396 106 430 106 navy
text 106 73.4 "Master-ready" right bold size=7
pline 110.0 70.0 160.0 70.0 164.0 82.0 300.0 82.0 304.0 70.0 430.0 70.0 navy
text 106 47.4 "Slave-ready" right bold size=7
pline 110.0 44.0 236.0 44.0 240.0 56.0 352.0 56.0 356.0 44.0 430.0 44.0 navy
text 106 21.4 "Data" right bold size=7
line 110 24 230 24 navy
poly 230 24 234 30 352 30 356 24 352 18 234 18 thin fill=green
text 293 21.4 "from the slave" center size=6.8
line 356 24 430 24 navy
arrow 166 76 234 54 red
arrow 242 56 298 72 red
arrow 306 70 350 56 red
:::

**Sequence of an input transfer:**

1. **t_{0}:** the master places the address and the command on the bus. All devices begin to decode them.
2. **t_{1}:** the master sets **Master-ready = 1**, to say that the address and the command are ready. The delay t_{1} − t_{0} allows for **skew**, that is for signals that left together but arrive at slightly different times.
3. **t_{2}:** the selected slave has done the operation. It places the data on the data lines and sets **Slave-ready = 1**.
4. **t_{3}:** Slave-ready arrives at the master. After a short delay for the skew and the set-up time, the master strobes the data and sets **Master-ready = 0**.
5. **t_{4}:** the master removes the address and the command.
6. **t_{5}:** the slave sees Master-ready go to 0. It removes the data and sets **Slave-ready = 0**. The transfer is complete.

Each change of one signal is the answer to a change of the other. This is called a **full handshake** or a **fully interlocked** handshake. It gives the highest flexibility and reliability.

For an **output transfer** the master places the data together with the address. The slave strobes the data when it receives Master-ready, and answers with Slave-ready = 1. The rest is the same.

:::fig Handshake on an asynchronous bus: output transfer
type: draw
size: 450 126
line 120 14 120 120 dash
text 120 5.4 "t_{0}" center italic size=7.2
line 160 14 160 120 dash
text 160 5.4 "t_{1}" center italic size=7.2
line 236 14 236 120 dash
text 236 5.4 "t_{2}" center italic size=7.2
line 300 14 300 120 dash
text 300 5.4 "t_{3}" center italic size=7.2
line 352 14 352 120 dash
text 352 5.4 "t_{4}" center italic size=7.2
line 392 14 392 120 dash
text 392 5.4 "t_{5}" center italic size=7.2
text 106 103.4 "Address" right bold size=7
text 106 94.4 "and command" right size=6.6
line 110 106 120 106 navy
poly 120 106 124 112 392 112 396 106 392 100 124 100 thin fill=cream
text 258 103.4 "valid" center size=6.8
line 396 106 430 106 navy
text 106 73.4 "Master-ready" right bold size=7
pline 110.0 70.0 160.0 70.0 164.0 82.0 300.0 82.0 304.0 70.0 430.0 70.0 navy
text 106 47.4 "Slave-ready" right bold size=7
pline 110.0 44.0 236.0 44.0 240.0 56.0 352.0 56.0 356.0 44.0 430.0 44.0 navy
text 106 21.4 "Data" right bold size=7
line 110 24 120 24 navy
poly 120 24 124 30 392 30 396 24 392 18 124 18 thin fill=pink
text 258 21.4 "from the master" center size=6.8
line 396 24 430 24 navy
arrow 166 76 234 54 red
arrow 242 56 298 72 red
arrow 306 70 350 56 red
:::

## 4.5.4 Comparison

| Point | Synchronous bus | Asynchronous bus |
|---|---|---|
| Timing | Common clock | Handshake: Master-ready and Slave-ready |
| Speed of the devices | Cycles fit the slowest device, or Slave-ready is used | The timing adjusts itself to every device |
| Delay per transfer | One round trip on the bus | Two round trips on the bus, so it is slower |
| Design of the interface | The clock must be distributed with little skew | No clock needed; the interface logic is simple and safe |
| Use | Most of the fast buses today | Where devices of very different speeds are connected |

:::note Example 5 (shortest bus cycle)
On a simple synchronous bus the maximum propagation delay is 5 ns. The devices need 6 ns to decode the address. The slowest device needs 25 ns to get its data, and the set-up time of the master's buffer is 3 ns. Find the shortest bus cycle and the highest data rate with 32 data lines.
The address travels 5 ns, decoding takes 6 ns, the access takes 25 ns, the data travel 5 ns and the set-up takes 3 ns.
Cycle = 5 + 6 + 25 + 5 + 3 = **44 ns**. Rate = 4 bytes/44 ns = **90.9 million bytes per second**. A faster device on the same bus gets no advantage from its speed.
:::

:::note Example 6 (several clock cycles)
A synchronous bus has a 100 MHz clock and 64 data lines. A transfer from device X takes 4 clock cycles and from device Y 10 clock cycles. Find the data rate for both.
Clock period = 10 ns. X: 8 bytes in 40 ns = **200 million bytes per second**. Y: 8 bytes in 100 ns = **80 million bytes per second**.
:::

# 4.6 The Memory System: Some Basic Concepts

The **maximum size of the memory** is decided by the number of address bits. A computer with k address bits can address 2^{k} locations:

| Address bits | Addressable locations |
|---|---|
| 16 | 2^{16} = 64K |
| 24 | 2^{24} = 16M |
| 32 | 2^{32} = 4G |
| 40 | 2^{40} = 1T |

Most computers are **byte addressable**, but the memory stores and gives a whole **word** in one access. If the address has 32 bits and a word has 4 bytes, the upper 30 bits choose the word and the lower 2 bits choose the byte inside it.

:::fig Connection of the memory to the processor
type: draw
size: 450 116
poly 30 10 140 10 140 110 30 110 thin fill=pink
text 85 97.4 "Processor" center bold size=7.8
poly 54 66 116 66 116 82 54 82 thin fill=cream
text 85 71.5 "MAR" center size=7
poly 54 34 116 34 116 50 54 50 thin fill=cream
text 85 39.5 "MDR" center size=7
poly 310 10 430 10 430 110 310 110 thin fill=cream
text 370 95.4 "Main memory" center bold size=7.8
text 370 71.4 "up to 2^{k} locations" center size=7.2
text 370 53.4 "word length = n bits" center size=7.2
poly 117 78.5 300.1 78.5 300.1 83 310 74 300.1 65 300.1 69.5 117 69.5 thin fill=grey
poly 117 42 126.9 51 126.9 46.5 300.1 46.5 300.1 51 310 42 300.1 33 300.1 37.5 126.9 37.5 126.9 33 thin fill=grey
arrow 140 20 310 20 navy
text 225 83.4 "k-bit address bus" center size=7.2
text 225 51.4 "n-bit data bus" center size=7.2
text 225 24.4 "control lines (R/W, MFC)" center size=7.2
:::

The processor and the memory are connected through the registers **MAR** and **MDR**:

- **Read:** the processor loads the address into MAR and sets R/W = 1. The memory places the data on the data lines and sends **MFC** (memory function completed). The processor loads the data into MDR.
- **Write:** the processor loads the address into MAR and the data into MDR, and sets R/W = 0.

**Measures of speed:**

- **Memory access time:** the time from the start of an operation to its completion, for example from Read to MFC.
- **Memory cycle time:** the **minimum time between the starts of two successive operations**, for example between two Reads. It is usually slightly longer than the access time.

A memory unit is a **random-access memory (RAM)** if any location can be reached in a fixed time that does not depend on its address. Disks and tapes are different: there the time depends on the position of the data.

The memory is much slower than the processor. Two ideas help: a **cache memory** holds the parts of a program that are in use now, and **virtual memory** makes the memory appear larger than it is.

# 4.7 Semiconductor RAM Memories

Semiconductor memories are available with cycle times from about 100 ns to less than 10 ns.

## 4.7.1 Internal organization of memory chips

The memory cells are arranged in an **array**. Each cell stores one bit. Each **row** is one word, and all its cells are connected to a common **word line**, which is driven by the address decoder. The cells of each **column** are connected to a **Sense/Write circuit** by two **bit lines**.

:::fig Organization of the cells in a memory chip with 16 words of 8 bits (FF = one cell)
type: draw
size: 450 188
poly 62 52 106 52 106 170 62 170 thin fill=blue
text 84 113.4 "Address" center bold size=7
text 84 103.4 "decoder" center bold size=7
arrow 34 158 62 158 navy
text 30 155.4 "A_{0}" right size=7.2
arrow 34 126 62 126 navy
text 30 123.4 "A_{1}" right size=7.2
arrow 34 94 62 94 navy
text 30 91.4 "A_{2}" right size=7.2
arrow 34 64 62 64 navy
text 30 61.4 "A_{3}" right size=7.2
line 106 165 400 165 navy
text 122 168.4 "W_{0}" center size=7
poly 178 145 202 145 202 159 178 159 thin fill=green
text 190 149.6 "FF" center bold size=6.8
line 190 159 190 165 navy
line 178 152 168 152 navy
line 202 152 212 152 navy
circle 190 165 1.5 navy
circle 190 165 0.7 navy
circle 168 152 1.5 navy
circle 168 152 0.7 navy
circle 212 152 1.5 navy
circle 212 152 0.7 navy
poly 260 145 284 145 284 159 260 159 thin fill=green
text 272 149.6 "FF" center bold size=6.8
line 272 159 272 165 navy
line 260 152 250 152 navy
line 284 152 294 152 navy
circle 272 165 1.5 navy
circle 272 165 0.7 navy
circle 250 152 1.5 navy
circle 250 152 0.7 navy
circle 294 152 1.5 navy
circle 294 152 0.7 navy
poly 342 145 366 145 366 159 342 159 thin fill=green
text 354 149.6 "FF" center bold size=6.8
line 354 159 354 165 navy
line 342 152 332 152 navy
line 366 152 376 152 navy
circle 354 165 1.5 navy
circle 354 165 0.7 navy
circle 332 152 1.5 navy
circle 332 152 0.7 navy
circle 376 152 1.5 navy
circle 376 152 0.7 navy
line 106 131 400 131 navy
text 122 134.4 "W_{1}" center size=7
poly 178 111 202 111 202 125 178 125 thin fill=green
text 190 115.6 "FF" center bold size=6.8
line 190 125 190 131 navy
line 178 118 168 118 navy
line 202 118 212 118 navy
circle 190 131 1.5 navy
circle 190 131 0.7 navy
circle 168 118 1.5 navy
circle 168 118 0.7 navy
circle 212 118 1.5 navy
circle 212 118 0.7 navy
poly 260 111 284 111 284 125 260 125 thin fill=green
text 272 115.6 "FF" center bold size=6.8
line 272 125 272 131 navy
line 260 118 250 118 navy
line 284 118 294 118 navy
circle 272 131 1.5 navy
circle 272 131 0.7 navy
circle 250 118 1.5 navy
circle 250 118 0.7 navy
circle 294 118 1.5 navy
circle 294 118 0.7 navy
poly 342 111 366 111 366 125 342 125 thin fill=green
text 354 115.6 "FF" center bold size=6.8
line 354 125 354 131 navy
line 342 118 332 118 navy
line 366 118 376 118 navy
circle 354 131 1.5 navy
circle 354 131 0.7 navy
circle 332 118 1.5 navy
circle 332 118 0.7 navy
circle 376 118 1.5 navy
circle 376 118 0.7 navy
line 106 83 400 83 navy
text 122 86.4 "W_{15}" center size=7
poly 178 63 202 63 202 77 178 77 thin fill=green
text 190 67.6 "FF" center bold size=6.8
line 190 77 190 83 navy
line 178 70 168 70 navy
line 202 70 212 70 navy
circle 190 83 1.5 navy
circle 190 83 0.7 navy
circle 168 70 1.5 navy
circle 168 70 0.7 navy
circle 212 70 1.5 navy
circle 212 70 0.7 navy
poly 260 63 284 63 284 77 260 77 thin fill=green
text 272 67.6 "FF" center bold size=6.8
line 272 77 272 83 navy
line 260 70 250 70 navy
line 284 70 294 70 navy
circle 272 83 1.5 navy
circle 272 83 0.7 navy
circle 250 70 1.5 navy
circle 250 70 0.7 navy
circle 294 70 1.5 navy
circle 294 70 0.7 navy
poly 342 63 366 63 366 77 342 77 thin fill=green
text 354 67.6 "FF" center bold size=6.8
line 354 77 354 83 navy
line 342 70 332 70 navy
line 366 70 376 70 navy
circle 354 83 1.5 navy
circle 354 83 0.7 navy
circle 332 70 1.5 navy
circle 332 70 0.7 navy
circle 376 70 1.5 navy
circle 376 70 0.7 navy
line 168 44 168 176 navy
line 212 44 212 176 navy
text 168 178.4 "b_{7}" center size=7
text 212 178.4 "b_{7}′" center size=7
poly 162 26 218 26 218 44 162 44 thin fill=cream
text 190 32.6 "Sense/Write" center bold size=6.6
arrow 190 16 190 26 navy
arrow 190 26 190 14 navy
text 190 4.4 "b_{7}" center bold size=7.2
line 250 44 250 176 navy
line 294 44 294 176 navy
text 250 178.4 "b_{1}" center size=7
text 294 178.4 "b_{1}′" center size=7
poly 244 26 300 26 300 44 244 44 thin fill=cream
text 272 32.6 "Sense/Write" center bold size=6.6
arrow 272 16 272 26 navy
arrow 272 26 272 14 navy
text 272 4.4 "b_{1}" center bold size=7.2
line 332 44 332 176 navy
line 376 44 376 176 navy
text 332 178.4 "b_{0}" center size=7
text 376 178.4 "b_{0}′" center size=7
poly 326 26 382 26 382 44 326 44 thin fill=cream
text 354 32.6 "Sense/Write" center bold size=6.6
arrow 354 16 354 26 navy
arrow 354 26 354 14 navy
text 354 4.4 "b_{0}" center bold size=7.2
text 231 91.4 "..." center bold size=10
text 313 91.4 "..." center bold size=10
text 231 32.4 "..." center bold size=10
text 313 32.4 "..." center bold size=10
text 420 37.4 "R/W" left size=7
text 420 25.4 "CS" left size=7
line 382 38 416 38 navy
line 382 30 416 30 navy
text 64 4.4 "Data input/output lines:" left size=7
:::

- **Read:** the Sense/Write circuits sense the information in the cells selected by the word line and send it to the output data lines.
- **Write:** they receive the input data and store them in the cells of the selected word.
- **R/W** says which operation is wanted. **CS (Chip Select)** selects this chip in a memory with many chips.

This chip has 16 words of 8 bits, so it is a **16 × 8** organization with 128 bits. It needs 4 address lines, 8 data lines, 2 control lines, and 2 lines for the power supply and ground: **16 external connections**.

A larger chip with 1K = 1024 cells may be organized in two ways:

- **128 × 8:** 7 address + 8 data + 2 control + 2 supply = **19 connections**.
- **1K × 1:** 10 address + 1 data + 2 control + 2 supply = **15 connections**.

:::fig Organization of a 1K × 1 memory chip
type: draw
size: 450 136
poly 97 82 159 82 159 126 97 126 thin fill=blue
text 128 105.7 "5-bit" center bold size=7.2
text 128 97.1 "decoder" center bold size=7.2
poly 215 76 325 76 325 132 215 132 thin fill=green
text 270 105.6 "32 × 32" center bold size=7.6
text 270 97 "memory cell array" center bold size=7.6
poly 215 44 325 44 325 64 215 64 thin fill=cream
text 270 51.4 "Sense/Write circuits" center bold size=7.2
poly 195 6 345 6 345 30 195 30 thin fill=blue
text 270 19.8 "32-to-1 output multiplexer" center bold size=7
text 270 11.2 "and input demultiplexer" center bold size=7
arrow 56 104 97 104 navy
text 52 106.4 "5-bit row" right size=7
text 52 97.4 "address" right size=7
arrow 96 18 195 18 navy
text 92 20.4 "5-bit column" right size=7
text 92 11.4 "address" right size=7
arrow 159 122 215 122 navy
arrow 159 113 215 113 navy
arrow 159 87 215 87 navy
text 187 124.4 "W_{0}" center size=6.8
text 187 104.4 "W_{1}" center size=6.8
text 187 89.4 "W_{31}" center size=6.8
text 187 95.4 "..." center size=8
line 240 76 240 64 navy
line 240 44 240 30 navy
line 270 76 270 64 navy
line 270 44 270 30 navy
line 300 76 300 64 navy
line 300 44 300 30 navy
line 325 58 372 58 navy
line 325 50 372 50 navy
text 376 55.4 "R/W" left size=7
text 376 47.4 "CS" left size=7
arrow 345 18 392 18 navy
arrow 392 18 345 18 navy
text 396 20.4 "Data" left size=7
text 396 11.4 "input/output" left size=7
:::

In the 1K × 1 chip the 10-bit address is divided into two groups of 5 bits. The **row address** selects one row of 32 cells, and all 32 are read in parallel. The **column address** connects only one of them to the data line, through the output multiplexer and input demultiplexer.

## 4.7.2 Static memories (SRAM)

A memory whose circuits **keep their state as long as power is applied** is a **static memory**.

:::fig A static RAM cell: a latch of two inverters and two transistors
type: draw
size: 450 130
line 110 26 110 116 navy
line 340 26 340 116 navy
text 110 119.4 "b" center bold size=7.6
text 340 119.4 "b′" center bold size=7.6
line 80 22 380 22 navy
text 384 19.4 "Word line" left size=7.2
text 225 7.4 "Bit lines b and b′ run to the Sense/Write circuit" center italic size=6.8
line 110 70 126 70 navy
line 126 70 134 70 navy
line 146 70 154 70 navy
line 134 70 146 70 thick
line 134 66 146 66 navy
line 140 66 140 56 navy
line 140 56 140 22 navy
circle 140 22 1.5 navy
circle 140 22 0.7 navy
text 140 77.4 "T_{1}" center bold size=7.2
line 296 70 304 70 navy
line 316 70 324 70 navy
line 304 70 316 70 thick
line 304 66 316 66 navy
line 310 66 310 56 navy
line 324 70 340 70 navy
line 310 56 310 22 navy
circle 310 22 1.5 navy
circle 310 22 0.7 navy
text 310 77.4 "T_{2}" center bold size=7.2
circle 110 70 1.5 navy
circle 110 70 0.7 navy
circle 340 70 1.5 navy
circle 340 70 0.7 navy
line 154 70 180 70 navy
line 270 70 296 70 navy
circle 180 70 1.5 navy
circle 180 70 0.7 navy
circle 270 70 1.5 navy
circle 270 70 0.7 navy
text 172 77.4 "X" center bold size=7.4
text 278 77.4 "Y" center bold size=7.4
pline 180.0 70.0 180.0 92.0 216.0 92.0 navy
poly 216 84 232 92 216 100 fill=blue
circle 234.3 92 2.3 thin fill=white
pline 236.6 92.0 270.0 92.0 270.0 70.0 navy
pline 270.0 70.0 270.0 48.0 236.0 48.0 navy
poly 236 40 220 48 236 56 fill=blue
circle 217.7 48 2.3 thin fill=white
pline 215.4 48.0 180.0 48.0 180.0 70.0 navy
:::

Two inverters are cross-connected to form a **latch**. The latch is connected to the two bit lines by the transistors T_{1} and T_{2}, which work as switches controlled by the word line. When the word line is at ground level the transistors are off and the latch keeps its state.

- **Read:** the word line is activated, which closes T_{1} and T_{2}. If the cell is in state 1, the signal on b is high and on b′ is low. The Sense/Write circuit at the end of the bit lines finds the state.
- **Write:** the Sense/Write circuit places the value on b and its complement on b′, and then the word line is activated. This forces the cell into the new state.

**CMOS cell:** the inverters are made from the transistor pairs (T_{3}, T_{4}) and (T_{5}, T_{6}).

:::fig CMOS memory cell with six transistors
type: draw
size: 450 154
line 74 20 74 142 navy
line 376 20 376 142 navy
text 74 145.4 "b" center bold size=7.6
text 376 145.4 "b′" center bold size=7.6
line 50 12 400 12 navy
text 404 9.4 "Word line" left size=7.2
line 170 134 280 134 navy
text 225 138.4 "V_{supply}" center bold size=7.4
line 170 104 170 112 navy
line 170 124 170 132 navy
line 170 112 170 124 thick
line 174 112 174 124 navy
circle 176.3 118 2.3 thin fill=white
line 178.6 118 186 118 navy
line 170 132 170 134 navy
line 170 104 170 58 navy
line 170 30 170 38 navy
line 170 50 170 58 navy
line 170 38 170 50 thick
line 174 38 174 50 navy
line 174 44 186 44 navy
line 163 30 177 30 navy
line 165.5 27 174.5 27 navy
line 168 24 172 24 navy
text 160 115.4 "T_{3}" center bold size=7.2
text 160 41.4 "T_{4}" center bold size=7.2
line 186 118 186 44 navy
line 280 104 280 112 navy
line 280 124 280 132 navy
line 280 112 280 124 thick
line 276 112 276 124 navy
circle 273.7 118 2.3 thin fill=white
line 271.4 118 264 118 navy
line 280 132 280 134 navy
line 280 104 280 58 navy
line 280 30 280 38 navy
line 280 50 280 58 navy
line 280 38 280 50 thick
line 276 38 276 50 navy
line 276 44 264 44 navy
line 273 30 287 30 navy
line 275.5 27 284.5 27 navy
line 278 24 282 24 navy
text 290 115.4 "T_{5}" center bold size=7.2
text 290 41.4 "T_{6}" center bold size=7.2
line 264 118 264 44 navy
circle 170 90 1.5 navy
circle 170 90 0.7 navy
circle 280 74 1.5 navy
circle 280 74 0.7 navy
line 170 90 264 90 navy
circle 264 90 1.5 navy
circle 264 90 0.7 navy
line 280 74 186 74 navy
circle 186 74 1.5 navy
circle 186 74 0.7 navy
line 98 90 106 90 navy
line 118 90 126 90 navy
line 106 90 118 90 thick
line 106 86 118 86 navy
line 112 86 112 76 navy
line 74 90 98 90 navy
line 126 90 170 90 navy
line 112 76 112 12 navy
circle 112 12 1.5 navy
circle 112 12 0.7 navy
text 112 97.4 "T_{1}" center bold size=7.2
text 156 93.4 "X" center bold size=7.4
line 324 74 332 74 navy
line 344 74 352 74 navy
line 332 74 344 74 thick
line 332 70 344 70 navy
line 338 70 338 60 navy
line 280 74 324 74 navy
line 352 74 376 74 navy
line 338 60 338 12 navy
circle 338 12 1.5 navy
circle 338 12 0.7 navy
text 338 81.4 "T_{2}" center bold size=7.2
text 294 77.4 "Y" center bold size=7.4
circle 74 90 1.5 navy
circle 74 90 0.7 navy
circle 376 74 1.5 navy
circle 376 74 0.7 navy
:::

In state 1 the voltage at X is kept high by having **T_{3} and T_{6} on**, while T_{4} and T_{5} are off. If T_{1} and T_{2} are turned on, the bit lines b and b′ have high and low signals.

**Properties of SRAM:** it is **volatile**, because the contents are lost when the power is interrupted. Its great advantage is **very low power consumption** with CMOS, since current flows only when the cell is accessed. It is very fast, with access times of a few nanoseconds. But a cell needs six transistors, so it is **expensive**. It is used for caches.

## 4.7.3 Asynchronous dynamic memories (DRAM)

A cheaper memory needs a simpler cell. Such a cell does not keep its state for ever, so the memory is called **dynamic**.

:::fig A dynamic RAM cell: one transistor and one capacitor
type: draw
size: 450 104
line 150 14 150 92 navy
text 150 95.4 "Bit line" center bold size=7.4
line 110 84 330 84 navy
text 334 81.4 "Word line" left bold size=7.4
line 186 58 194 58 navy
line 206 58 214 58 navy
line 194 58 206 58 thick
line 194 62 206 62 navy
line 200 62 200 72 navy
line 200 72 200 84 navy
circle 200 84 1.5 navy
circle 200 84 0.7 navy
line 150 58 186 58 navy
circle 150 58 1.5 navy
circle 150 58 0.7 navy
text 216 65.4 "T" center bold size=7.6
line 214 58 250 58 navy
line 250 58 250 46 navy
line 240 46 260 46 thick
line 240 41 260 41 thick
line 250 41 250 28 navy
line 243 28 257 28 navy
line 245.5 25 254.5 25 navy
line 248 22 252 22 navy
text 266 41.4 "C" left bold size=7.6
text 300 41.4 "charge = the stored bit" left italic size=7
:::

The information is stored as a **charge on a capacitor C**. The charge stays only for **tens of milliseconds**, but the cell must keep the information for a much longer time. So the contents must be **refreshed periodically**, by restoring the charge to its full value.

- **Write:** the transistor T is turned on and a voltage is applied to the bit line. This charges the capacitor.
- **Read:** T is turned on. A sense amplifier on the bit line finds out whether the charge is above a threshold value. If so, it drives the bit line to the full voltage of a 1, which **recharges the capacitor**. If not, it pulls the line to ground. So **reading a cell refreshes it**, and all the cells of the selected row are refreshed at the same time.

**A 16-megabit chip organized as 2M × 8:** the cells form an array of 4096 × 4096. Each row of 4096 cells is divided into 512 groups of 8, so it stores 512 bytes. 12 bits choose the row and 9 bits choose the group: 21 address bits in all.

:::fig Internal organization of a 2M × 8 dynamic memory chip
type: draw
size: 450 162
poly 81 104 143 104 143 132 81 132 thin fill=blue
text 112 119.8 "Row address" center bold size=7
text 112 111.2 "latch" center bold size=7
poly 174 104 226 104 226 132 174 132 thin fill=blue
text 200 119.8 "Row" center bold size=7
text 200 111.2 "decoder" center bold size=7
poly 260 101 360 101 360 135 260 135 thin fill=green
text 310 119.6 "4096 × (512 × 8)" center bold size=7.4
text 310 111 "cell array" center bold size=7.4
poly 81 20 143 20 143 48 81 48 thin fill=blue
text 112 35.8 "Column" center bold size=7
text 112 27.2 "address latch" center bold size=7
poly 174 20 226 20 226 48 174 48 thin fill=blue
text 200 35.8 "Column" center bold size=7
text 200 27.2 "decoder" center bold size=7
poly 260 66 360 66 360 86 260 86 thin fill=cream
text 310 73.5 "Sense/Write circuits" center bold size=7
arrow 143 118 174 118 navy
arrow 226 118 260 118 navy
arrow 143 34 174 34 navy
pline 226.0 34.0 310.0 34.0 310.0 62.0 navy
arrow 310 58 310 66 navy
line 310 101 310 86 navy
pline 40.0 76.0 62.0 76.0 62.0 118.0 70.0 118.0 navy
arrow 66 118 81 118 navy
pline 62.0 76.0 62.0 34.0 70.0 34.0 navy
arrow 66 34 81 34 navy
text 36 78.4 "Row/column" right size=6.6
text 36 69.4 "address" right size=6.6
arrow 112 150 112 132 navy
text 112 151.4 "RAS" center bold size=7.2
arrow 112 2 112 20 navy
text 126 3.4 "CAS" left bold size=7.2
line 360 80 384 80 navy
line 360 72 384 72 navy
text 388 77.4 "CS" left size=7
text 388 69.4 "R/W" left size=7
pline 340.0 66.0 340.0 20.0 navy
arrow 340 26 340 16 navy
text 346 17.4 "D_{7} ... D_{0}" left bold size=7.2
text 36 59.4 "A_{20–9} / A_{8–0}" right size=6.4
:::

To save pins, the row address and the column address use the **same pins**, one after the other:

1. The row address is applied and loaded into the row address latch by a pulse on **RAS (Row Address Strobe)**. All the cells of this row are read and refreshed.
2. The column address is applied and loaded by **CAS (Column Address Strobe)**. The selected group of 8 Sense/Write circuits is connected to the data lines D_{7} to D_{0}.

RAS and CAS are active when low. A **refresh circuit** makes sure that every row is accessed often enough. The timing is controlled by a **memory controller**, and the processor must take into account the delay. That is why these chips are called **asynchronous** DRAMs.

**Fast page mode.** All 4096 cells of the selected row are already in the sense amplifiers, but only 8 of them are used. If successive bytes of the same row are needed, it is enough to apply **new column addresses with successive CAS pulses**. The row need not be selected again. This block transfer is much faster and suits the cache blocks.

## 4.7.4 Synchronous DRAM (SDRAM)

In a **synchronous DRAM** the operation is directly synchronized with a **clock signal**. The cell array is the same, but the address and data connections are buffered by **registers**.

:::fig Synchronous DRAM
type: draw
size: 450 230
poly 81 166 143 166 143 194 81 194 thin fill=blue
text 112 181.8 "Row address" center bold size=7
text 112 173.2 "latch" center bold size=7
poly 174 166 226 166 226 194 174 194 thin fill=blue
text 200 181.8 "Row" center bold size=7
text 200 173.2 "decoder" center bold size=7
poly 260 163 360 163 360 197 260 197 thin fill=green
text 310 177.3 "Cell array" center bold size=7.4
poly 81 82 143 82 143 110 81 110 thin fill=blue
text 112 97.8 "Column" center bold size=7
text 112 89.2 "address counter" center bold size=7
poly 174 82 226 82 226 110 174 110 thin fill=blue
text 200 97.8 "Column" center bold size=7
text 200 89.2 "decoder" center bold size=7
poly 260 128 360 128 360 148 260 148 thin fill=cream
text 310 139.8 "Read/Write circuits" center bold size=7
text 310 131.2 "and latches" center bold size=7
arrow 143 180 174 180 navy
arrow 226 180 260 180 navy
arrow 143 96 174 96 navy
pline 226.0 96.0 310.0 96.0 310.0 124.0 navy
arrow 310 120 310 128 navy
line 310 163 310 148 navy
pline 40.0 138.0 62.0 138.0 62.0 180.0 70.0 180.0 navy
arrow 66 180 81 180 navy
pline 62.0 138.0 62.0 96.0 70.0 96.0 navy
arrow 66 96 81 96 navy
text 36 140.4 "Row/column" right size=6.6
text 36 131.4 "address" right size=6.6
poly 81 203 143 203 143 225 81 225 thin fill=pink
text 112 215.8 "Refresh" center bold size=7
text 112 207.2 "counter" center bold size=7
arrow 112 203 112 194 navy
poly 63 7 173 7 173 45 63 45 thin fill=pink
text 118 32.1 "Mode register" center bold size=7
text 118 23.5 "and" center bold size=7
text 118 14.9 "timing control" center bold size=7
arrow 44 42 63 42 navy
text 41 39.4 "Clock" right size=6.6
arrow 44 34 63 34 navy
text 41 31.4 "RAS" right size=6.6
arrow 44 26 63 26 navy
text 41 23.4 "CAS" right size=6.6
arrow 44 18 63 18 navy
text 41 15.4 "R/W" right size=6.6
arrow 44 10 63 10 navy
text 41 7.4 "CS" right size=6.6
poly 229 53 295 53 295 75 229 75 thin fill=cream
text 262 65.8 "Data input" center bold size=7
text 262 57.2 "register" center bold size=7
poly 325 53 391 53 391 75 325 75 thin fill=cream
text 358 65.8 "Data output" center bold size=7
text 358 57.2 "register" center bold size=7
arrow 270 75 284 128 navy
arrow 336 128 350 75 navy
pline 262.0 53.0 262.0 32.0 358.0 32.0 358.0 53.0 navy
arrow 262 46 262 53 navy
arrow 310 32 310 16 navy
text 316 15.4 "Data" left bold size=7.4
arrow 173 26 204 26 navy
text 208 23.4 "to all the parts" left italic size=6.8
:::

- A Read loads the contents of all the cells of a row into **latches**. Data of the selected columns are then moved to the data output register.
- The refresh counter gives the addresses of the rows to be refreshed. The contents of the latches are not changed by a refresh.
- The chip has several modes of operation, which are chosen by writing control information into the **mode register**, for example the length of a **burst**. In a burst no pulses on CAS are needed for the next columns: a **column counter** makes the addresses.

:::fig Burst read of four words from an SDRAM (RAS, CAS: active when low)
type: draw
size: 450 132
line 90 10 90 128 dash
line 138 10 138 128 dash
line 186 10 186 128 dash
line 234 10 234 128 dash
line 282 10 282 128 dash
line 330 10 330 128 dash
line 378 10 378 128 dash
line 426 10 426 128 dash
text 76 106.4 "Clock" right bold size=7
pline 82.0 104.0 90.0 104.0 94.0 114.0 114.0 114.0 118.0 104.0 138.0 104.0 142.0 114.0 162.0 114.0 166.0 104.0 186.0 104.0 190.0 114.0 210.0 114.0 214.0 104.0 234.0 104.0 238.0 114.0 258.0 114.0 262.0 104.0 282.0 104.0 286.0 114.0 306.0 114.0 310.0 104.0 330.0 104.0 334.0 114.0 354.0 114.0 358.0 104.0 378.0 104.0 382.0 114.0 402.0 114.0 406.0 104.0 426.0 104.0 430.0 114.0 434.0 114.0 navy
text 76 86.4 "R/W" right bold size=7
pline 82.0 94.0 434.0 94.0 navy
text 76 68.4 "RAS" right bold size=7
pline 82.0 76.0 96.0 76.0 100.0 66.0 142.0 66.0 146.0 76.0 434.0 76.0 navy
text 76 50.4 "CAS" right bold size=7
pline 82.0 58.0 166.0 58.0 170.0 48.0 214.0 48.0 218.0 58.0 434.0 58.0 navy
text 76 32.4 "Address" right bold size=7
line 82 35 92 35 navy
poly 92 35 96 40 136 40 140 35 136 30 96 30 thin fill=cream
text 116 32.4 "row" center size=6.8
line 140 35 164 35 navy
poly 164 35 168 40 208 40 212 35 208 30 168 30 thin fill=cream
text 188 32.4 "column" center size=6.8
line 212 35 434 35 navy
text 76 14.4 "Data" right bold size=7
line 82 17 230 17 navy
poly 230 17 234 22 274 22 278 17 274 12 234 12 thin fill=green
text 254 14.4 "D_{0}" center size=6.8
poly 278 17 282 22 322 22 326 17 322 12 282 12 thin fill=green
text 302 14.4 "D_{1}" center size=6.8
poly 326 17 330 22 370 22 374 17 370 12 330 12 thin fill=green
text 350 14.4 "D_{2}" center size=6.8
poly 374 17 378 22 418 22 422 17 418 12 378 12 thin fill=green
text 398 14.4 "D_{3}" center size=6.8
text 114 120.4 "1" center bold size=6.8
text 162 120.4 "2" center bold size=6.8
text 210 120.4 "3" center bold size=6.8
text 258 120.4 "4" center bold size=6.8
text 306 120.4 "5" center bold size=6.8
text 354 120.4 "6" center bold size=6.8
text 402 120.4 "7" center bold size=6.8
:::

In the figure the row address is latched in cycle 1. After a delay the column address is latched, and after one more delay the first word appears in cycle 4. The next three words follow in the next three cycles.

**Latency** is the time taken to transfer the **first word** of a block. **Bandwidth** is the number of bits or bytes that can be transferred in one second.

**DDR SDRAM (double data rate):** a standard SDRAM does its actions on the rising edge of the clock. A DDR SDRAM transfers data on **both edges**, which doubles the bandwidth for long bursts. To allow this, the cell array is organized in **two banks**, and consecutive words are stored in different banks (interleaving).

:::note Example 7 (latency and bandwidth)
An SDRAM with 64 data lines has a 100 MHz clock and works as in the burst figure. A cache block of 32 bytes is read. Find the latency, the time for the block, the average rate and the peak rate.
Clock period = 10 ns. One word = 8 bytes, so the block is 4 words.
The first word is available at the end of cycle 4: **latency = 40 ns**. The fourth word comes in cycle 7: **block time = 70 ns**.
Average rate = 32 bytes/70 ns = **457 million bytes per second**. Peak rate inside the burst = 8 bytes/10 ns = **800 million bytes per second**.
:::

:::note Example 8 (refresh overhead)
An SDRAM has 8192 rows. All of them must be refreshed every 64 ms. The refresh of one row takes 6 cycles of a 200 MHz clock. What part of the time is lost?
Time for all rows = 8192 × 6 × 5 ns = 245 760 ns = **0.246 ms**.
Overhead = 0.246/64 = 0.0038, that is **less than 0.4%** of the time.
:::

## 4.7.5 Structure of larger memories

One chip is usually not enough. Chips are connected in rows and columns. Chips **side by side** make the **word longer**, and more **rows** of chips give **more words**.

:::fig A 2M × 32 memory module built from sixteen 512K × 8 static chips
type: draw
size: 450 158
poly 33 52 83 52 83 148 33 148 thin fill=blue
text 58 101.7 "2-bit" center bold size=7.2
text 58 93.1 "decoder" center bold size=7.2
text 8 123.4 "A_{19}" left size=7.2
text 8 79.4 "A_{20}" left size=7.2
arrow 22 126 33 126 navy
arrow 22 82 33 82 navy
line 83 146 385 146 navy
text 94 149.4 "CS 0" center size=6.2
poly 117 122 167 122 167 142 117 142 thin fill=green
text 142 129.6 "512K × 8" center bold size=6.8
line 142 146 142 142 navy
circle 142 146 1.5 navy
circle 142 146 0.7 navy
line 176 132 167 132 navy
poly 195 122 245 122 245 142 195 142 thin fill=green
text 220 129.6 "512K × 8" center bold size=6.8
line 220 146 220 142 navy
circle 220 146 1.5 navy
circle 220 146 0.7 navy
line 254 132 245 132 navy
poly 273 122 323 122 323 142 273 142 thin fill=green
text 298 129.6 "512K × 8" center bold size=6.8
line 298 146 298 142 navy
circle 298 146 1.5 navy
circle 298 146 0.7 navy
line 332 132 323 132 navy
poly 351 122 401 122 401 142 351 142 thin fill=green
text 376 129.6 "512K × 8" center bold size=6.8
line 376 146 376 142 navy
circle 376 146 1.5 navy
circle 376 146 0.7 navy
line 410 132 401 132 navy
line 83 112 385 112 navy
text 94 115.4 "CS 1" center size=6.2
poly 117 88 167 88 167 108 117 108 thin fill=green
text 142 95.6 "512K × 8" center bold size=6.8
line 142 112 142 108 navy
circle 142 112 1.5 navy
circle 142 112 0.7 navy
line 176 98 167 98 navy
poly 195 88 245 88 245 108 195 108 thin fill=green
text 220 95.6 "512K × 8" center bold size=6.8
line 220 112 220 108 navy
circle 220 112 1.5 navy
circle 220 112 0.7 navy
line 254 98 245 98 navy
poly 273 88 323 88 323 108 273 108 thin fill=green
text 298 95.6 "512K × 8" center bold size=6.8
line 298 112 298 108 navy
circle 298 112 1.5 navy
circle 298 112 0.7 navy
line 332 98 323 98 navy
poly 351 88 401 88 401 108 351 108 thin fill=green
text 376 95.6 "512K × 8" center bold size=6.8
line 376 112 376 108 navy
circle 376 112 1.5 navy
circle 376 112 0.7 navy
line 410 98 401 98 navy
line 83 78 385 78 navy
text 94 81.4 "CS 2" center size=6.2
poly 117 54 167 54 167 74 117 74 thin fill=green
text 142 61.6 "512K × 8" center bold size=6.8
line 142 78 142 74 navy
circle 142 78 1.5 navy
circle 142 78 0.7 navy
line 176 64 167 64 navy
poly 195 54 245 54 245 74 195 74 thin fill=green
text 220 61.6 "512K × 8" center bold size=6.8
line 220 78 220 74 navy
circle 220 78 1.5 navy
circle 220 78 0.7 navy
line 254 64 245 64 navy
poly 273 54 323 54 323 74 273 74 thin fill=green
text 298 61.6 "512K × 8" center bold size=6.8
line 298 78 298 74 navy
circle 298 78 1.5 navy
circle 298 78 0.7 navy
line 332 64 323 64 navy
poly 351 54 401 54 401 74 351 74 thin fill=green
text 376 61.6 "512K × 8" center bold size=6.8
line 376 78 376 74 navy
circle 376 78 1.5 navy
circle 376 78 0.7 navy
line 410 64 401 64 navy
line 83 44 385 44 navy
text 94 47.4 "CS 3" center size=6.2
poly 117 20 167 20 167 40 117 40 thin fill=green
text 142 27.6 "512K × 8" center bold size=6.8
line 142 44 142 40 navy
circle 142 44 1.5 navy
circle 142 44 0.7 navy
line 176 30 167 30 navy
poly 195 20 245 20 245 40 195 40 thin fill=green
text 220 27.6 "512K × 8" center bold size=6.8
line 220 44 220 40 navy
circle 220 44 1.5 navy
circle 220 44 0.7 navy
line 254 30 245 30 navy
poly 273 20 323 20 323 40 273 40 thin fill=green
text 298 27.6 "512K × 8" center bold size=6.8
line 298 44 298 40 navy
circle 298 44 1.5 navy
circle 298 44 0.7 navy
line 332 30 323 30 navy
poly 351 20 401 20 401 40 351 40 thin fill=green
text 376 27.6 "512K × 8" center bold size=6.8
line 376 44 376 40 navy
circle 376 44 1.5 navy
circle 376 44 0.7 navy
line 410 30 401 30 navy
line 176 138 176 14 navy
text 176 5.4 "D_{31–24}" center bold size=7
line 254 138 254 14 navy
text 254 5.4 "D_{23–16}" center bold size=7
line 332 138 332 14 navy
text 332 5.4 "D_{15–8}" center bold size=7
line 410 138 410 14 navy
text 410 5.4 "D_{7–0}" center bold size=7
text 8 21.4 "A_{0} to A_{18}, R/W:" left size=6.8
text 8 12.4 "to all 16 chips" left size=6.8
:::

The module in the figure has 2M words of 32 bits, made from **512K × 8** static chips:

- four chips in a row give 4 × 8 = **32 bits**;
- four rows give 4 × 512K = **2M words**, so 16 chips are needed;
- 21 address bits select a word: **19 bits** go to every chip, and the other **two bits** go to a 2-bit decoder that drives the Chip Select inputs of the four rows.

Each chip has **three-state outputs**, so only the selected row drives the data lines. Large dynamic memories are built on small boards that plug into sockets: **SIMM** (single in-line memory module) and **DIMM** (dual in-line memory module).

:::note Example 9 (how many chips?)
A memory of 4M × 64 is to be built from 1M × 16 chips. How many chips, address lines and decoder inputs are needed?
Chips in a row = 64/16 = 4. Rows = 4M/1M = 4. **Total = 16 chips.**
4M = 2^{22} words, so there are 22 address lines. 1M = 2^{20}, so **20 lines go to every chip** and the other **2 lines go to a 2-to-4 decoder** for the Chip Select inputs.
:::

## 4.7.6 Memory controller

Dynamic chips use multiplexed addresses, but the processor sends all the bits of an address at the same time. The **memory controller** is a circuit between the processor and the dynamic memory that does the change.

:::fig Use of a memory controller
type: draw
size: 450 114
poly 16 14 96 14 96 110 16 110 thin fill=pink
text 56 59.2 "Processor" center bold size=7.8
poly 184 14 264 14 264 110 184 110 thin fill=blue
text 224 63.5 "Memory" center bold size=7.8
text 224 54.9 "controller" center bold size=7.8
poly 352 14 432 14 432 110 352 110 thin fill=green
text 392 63.5 "Dynamic" center bold size=7.8
text 392 54.9 "memory" center bold size=7.8
arrow 96 98 184 98 navy
text 140 101.4 "Address" center size=6.8
arrow 96 80 184 80 navy
text 140 83.4 "R/W" center size=6.8
arrow 96 62 184 62 navy
text 140 65.4 "Request" center size=6.8
arrow 96 44 184 44 navy
text 140 47.4 "Clock" center size=6.8
arrow 264 102 352 102 navy
text 308 104.8 "Row/column address" center size=6.4
arrow 264 89.4 352 89.4 navy
text 308 92.2 "RAS" center size=6.4
arrow 264 76.8 352 76.8 navy
text 308 79.6 "CAS" center size=6.4
arrow 264 64.2 352 64.2 navy
text 308 67 "R/W" center size=6.4
arrow 264 51.6 352 51.6 navy
text 308 54.4 "CS" center size=6.4
arrow 264 39 352 39 navy
text 308 41.8 "Clock" center size=6.4
poly 96 20 103.7 27 103.7 23.5 344.3 23.5 344.3 27 352 20 344.3 13 344.3 16.5 103.7 16.5 103.7 13 thin fill=grey
poly 184 15 264 15 264 25 184 25 thin fill=white
text 224 17.4 "Data (direct)" center size=6.6
:::

It accepts a complete address and the R/W signal, together with a Request signal. It then sends the row part and the column part of the address one after the other, and makes the RAS and CAS signals. It also sends R/W and CS. The data lines are connected directly between the processor and the memory. If the chips cannot refresh themselves, the controller also gives the refresh cycles.

| Point | SRAM | DRAM |
|---|---|---|
| Cell | Latch with six transistors | One transistor and one capacitor |
| Refresh | Not needed | Needed every few tens of milliseconds |
| Speed | Very fast | Slower |
| Density | Low | High |
| Cost per bit | High | Low |
| Address pins | All bits together | Row and column multiplexed (RAS, CAS) |
| Use | Cache memory | Main memory |

# 4.8 Read-Only Memories

SRAM and DRAM are **volatile**. Many applications need a memory that keeps its contents when the power is off, for example to hold the program that starts a computer. Such a **nonvolatile** memory is normally only read, so it is called a **read-only memory (ROM)**.

:::fig A ROM cell
type: draw
size: 450 116
line 150 10 150 104 navy
text 150 107.4 "Bit line" center bold size=7.4
line 110 92 330 92 navy
text 334 89.4 "Word line" left bold size=7.4
line 150 70 186 70 navy
circle 150 70 1.5 navy
circle 150 70 0.7 navy
line 186 70 194 70 navy
line 206 70 214 70 navy
line 194 70 206 70 thick
line 194 74 206 74 navy
line 200 74 200 84 navy
line 200 84 200 92 navy
circle 200 92 1.5 navy
circle 200 92 0.7 navy
text 218 77.4 "T" center bold size=7.6
line 214 70 250 70 navy
line 250 70 250 54 navy
circle 250 51 3 thin fill=white
line 250 48 250 32 navy
line 243 32 257 32 navy
line 245.5 29 254.5 29 navy
line 248 26 252 26 navy
text 260 48.4 "P" left bold size=7.6
text 276 52.4 "connected: the cell stores 0" left size=7
text 276 42.4 "not connected: the cell stores 1" left size=7
text 144 17.4 "to the sense circuit" right italic size=6.8
:::

**ROM cell:** if the transistor is connected to ground at point P, the cell stores a **0**. If it is not connected, the cell stores a **1**. The bit line is connected through a resistor to the power supply. To read the cell, the word line is activated. The switch closes, and the voltage of the bit line drops to near zero if there is a connection at P. Otherwise the bit line stays high. The data are written into a ROM **when it is manufactured**.

| Type | How it is written | How it is erased | Remarks |
|---|---|---|---|
| **ROM** | By the manufacturer, with a mask | Not possible | Cheap only for very large numbers |
| **PROM** (programmable ROM) | Once by the user: fuses at P are burnt out with high-current pulses | Not possible | Flexible and quick for small numbers |
| **EPROM** (erasable, reprogrammable ROM) | By trapping charge in a special transistor | With **ultraviolet light** through a window; the whole chip is erased | Must be taken out of the circuit for reprogramming |
| **EEPROM** (electrically erasable) | Electrically | **Electrically**, and single cells can be erased | Need not be removed; different voltages are needed for erasing, writing and reading |
| **Flash memory** | Electrically, a **block** of cells at a time | Electrically, in blocks | High density, low cost per bit, low power |

**Flash memory** uses a single transistor for a cell, like the EEPROM idea. One can read a single cell, but write only an entire block. Before writing, the previous contents of the block are erased. Because of its low power it is used in phones, cameras and music players. Larger units are **flash cards** and **flash drives** (solid-state drives).

Compared with hard disks, flash drives have **no moving parts**. They have a shorter access time, use less power and do not suffer from vibration. Their disadvantages are a higher cost per bit, and a cell that becomes weak after a large number of writes.

# 4.9 Speed, Size and Cost of Memory Systems

An ideal memory would be **fast, large and cheap**. No single kind of memory has all three.

| Kind | Speed | Size | Cost per bit | Use |
|---|---|---|---|---|
| **SRAM** (static RAM) | Very fast | Small: a cell has six transistors | High | Cache |
| **DRAM** (dynamic RAM) | Slower | Large: a cell has one transistor and a capacitor | Lower | Main memory |
| **Magnetic disk, SSD** | Much slower | Very large | Very low | Secondary storage |

The solution is a **memory hierarchy**: different kinds of memory are used together, so that the whole appears nearly as fast as the fastest and as large as the largest.

:::fig Memory hierarchy
type: draw
size: 460 149
poly 195 123 265 123 265 143 195 143 thin fill=pink
text 230 130.3 "Registers" center bold size=7.4
poly 180 94 280 94 280 114 180 114 thin fill=blue
text 230 101.3 "Primary cache (L1)" center bold size=7.4
line 230 123 230 114 navy
poly 165 65 295 65 295 85 165 85 thin fill=blue
text 230 72.3 "Secondary cache (L2)" center bold size=7.4
line 230 94 230 85 navy
poly 150 36 310 36 310 56 150 56 thin fill=cream
text 230 43.3 "Main memory" center bold size=7.4
line 230 65 230 56 navy
poly 135 7 325 7 325 27 135 27 thin fill=green
text 230 14.3 "Magnetic disk / SSD" center bold size=7.4
line 230 36 230 27 navy
arrow 70 135 70 33 navy
text 70 18.9 "Increasing" center size=6.8
text 70 10.3 "size" center size=6.8
arrow 362 15 362 117 navy
text 362 132.9 "Increasing" center size=6.8
text 362 124.3 "speed" center size=6.8
arrow 420 15 420 117 navy
text 420 132.9 "Increasing" center size=6.8
text 420 124.3 "cost per bit" center size=6.8
:::

- **Processor registers** are the fastest. They are part of the processor.
- **Primary cache (L1)** is on the processor chip. It is small, because it competes with other circuits for space on the chip.
- **Secondary cache (L2)** is larger and somewhat slower. It is placed between the L1 cache and the main memory.
- **Main memory** is large and built with DRAM chips. It is much slower than the cache.
- **Secondary storage** (disk) is very large and cheap, but very slow compared with the semiconductor memory.

Going down the hierarchy the **size increases**, and the **speed and the cost per bit decrease**. During program execution the speed of memory access is most important. The instructions and data that will be used in the near future are kept as close to the processor as possible.

# 4.10 Cache Memories

The processor is much faster than the main memory. A **cache** makes the main memory appear faster than it really is. Its success depends on a property of programs called **locality of reference**: many instructions in a few localized areas of the program are executed repeatedly, and the rest are used rarely. Loops and procedures cause this.

- **Temporal locality:** a recently used item is likely to be used again **soon**. So an item that is needed for the first time is copied into the cache.
- **Spatial locality:** items **close** to a recently used item are likely to be used soon. So a whole **block** of successive words is copied, not only one word. A block in the cache is also called a **cache line**.

:::fig Use of a cache memory
type: draw
size: 460 53
poly 37 7 123 7 123 47 37 47 thin fill=pink
text 80 24.2 "Processor" center bold size=7.8
poly 190 7 270 7 270 47 190 47 thin fill=green
text 230 24.2 "Cache" center bold size=7.8
poly 337 7 433 7 433 47 337 47 thin fill=cream
text 385 24.2 "Main memory" center bold size=7.8
poly 123 27 131.8 35 131.8 31 181.2 31 181.2 35 190 27 181.2 19 181.2 23 131.8 23 131.8 19 thin fill=grey
poly 270 27 278.8 35 278.8 31 328.2 31 328.2 35 337 27 328.2 19 328.2 23 278.8 23 278.8 19 thin fill=grey
text 156 40.4 "words" center italic size=7
text 303 40.4 "blocks" center italic size=7
:::

The cache can hold only a small number of blocks compared with the main memory. The rule that says which memory block goes to which place in the cache is the **mapping function**. When the cache is full and a new block is needed, the **replacement algorithm** decides which block is removed.

## 4.10.1 Read and write operations

The processor does not know that there is a cache. It sends Read and Write requests with memory addresses. The cache control circuit finds out whether the word is in the cache.

- **Read hit or write hit:** the word is in the cache. For a read, the word is taken from the cache, and the main memory is not used.
- **Write hit, write-through:** the cache and the main memory are updated **at the same time**. It is simple, but there are unnecessary writes if a word changes many times.
- **Write hit, write-back (copy-back):** only the cache is updated, and the block is marked with a **dirty (modified) bit**. The main memory is updated later, when the block is removed from the cache. The whole block is then written back, even if only one word was changed.
- **Read miss:** the word is not in the cache. The block that contains it is copied from the main memory into the cache, and then the word is sent to the processor. With **load-through (early restart)** the word is sent to the processor as soon as it is read, without waiting for the rest of the block.
- **Write miss:** with write-through the word is written directly into the main memory. With write-back the block is first brought into the cache, and then the word in the cache is overwritten.

:::note Example 10 (gain from a cache)
A cache access takes 2 ns. On a miss, 50 ns are needed to get the word. The hit rate is 95%. Find the average access time.
t_{avg} = 0.95 × 2 + 0.05 × 50 = 1.9 + 2.5 = **4.4 ns**, more than ten times faster than 50 ns.
:::

## 4.10.2 Mapping functions

To explain the three methods, take a cache of **128 blocks of 16 words** each, that is 2048 (2K) words, and a main memory with **16-bit addresses**. The memory has 64K words = **4096 blocks** of 16 words. Consecutive addresses refer to consecutive words.

### (a) Direct mapping

This is the simplest method. **Block j of the main memory goes to block (j modulo 128) of the cache.** So the memory blocks 0, 128, 256, ... are all placed in cache block 0; the blocks 1, 129, 257, ... in cache block 1, and so on.

:::fig Direct-mapped cache
type: draw
size: 460 185
text 130 173 "Cache" center bold size=7.2
poly 93 152.6 167 152.6 167 167.6 93 167.6 thin fill=blue
text 130 157.7 "Block 0" center size=6.8
poly 93 137.6 167 137.6 167 152.6 93 152.6 thin fill=cream
text 130 142.7 "Block 1" center size=6.8
poly 93 122.6 167 122.6 167 137.6 93 137.6 thin fill=white
text 130 127.7 "..." center size=6.8
poly 93 107.6 167 107.6 167 122.6 93 122.6 thin fill=green
text 130 112.7 "Block 127" center size=6.8
poly 67 152.6 93 152.6 93 167.6 67 167.6 thin fill=blue
text 80 157.8 "tag" center size=6.4
poly 67 137.6 93 137.6 93 152.6 67 152.6 thin fill=cream
text 80 142.8 "tag" center size=6.4
poly 67 122.6 93 122.6 93 137.6 67 137.6 thin fill=white
poly 67 107.6 93 107.6 93 122.6 67 122.6 thin fill=green
text 80 112.8 "tag" center size=6.4
text 340 173 "Main memory" center bold size=7.2
poly 295 152.6 385 152.6 385 167.6 295 167.6 thin fill=blue
text 340 157.7 "Block 0" center size=6.8
poly 295 137.6 385 137.6 385 152.6 295 152.6 thin fill=cream
text 340 142.7 "Block 1" center size=6.8
poly 295 122.6 385 122.6 385 137.6 295 137.6 thin fill=white
text 340 127.7 "..." center size=6.8
poly 295 107.6 385 107.6 385 122.6 295 122.6 thin fill=green
text 340 112.7 "Block 127" center size=6.8
poly 295 92.6 385 92.6 385 107.6 295 107.6 thin fill=blue
text 340 97.7 "Block 128" center size=6.8
poly 295 77.6 385 77.6 385 92.6 295 92.6 thin fill=cream
text 340 82.7 "Block 129" center size=6.8
poly 295 62.6 385 62.6 385 77.6 295 77.6 thin fill=white
text 340 67.7 "..." center size=6.8
poly 295 47.6 385 47.6 385 62.6 295 62.6 thin fill=green
text 340 52.7 "Block 4095" center size=6.8
arrow 294 160.1 168 160.1 navy
arrow 294 145.1 168 145.1 navy
arrow 294 115.1 168 115.1 navy
arrow 294 100.1 168 160.1 red
arrow 294 85.1 168 145.1 red
text 230 38 "main memory address (16 bits)" center italic size=6.8
poly 130 15.6 190 15.6 190 31.6 130 31.6 thin fill=pink
text 160 21.1 "Tag" center bold size=7
text 160 7 "5 bits" center size=6.6
poly 190 15.6 274 15.6 274 31.6 190 31.6 thin fill=blue
text 232 21.1 "Block" center bold size=7
text 232 7 "7 bits" center size=6.6
poly 274 15.6 330 15.6 330 31.6 274 31.6 thin fill=cream
text 302 21.1 "Word" center bold size=7
text 302 7 "4 bits" center size=6.6
:::

The 16-bit address is divided into three fields:

- **Word (4 bits):** selects one of the 16 words in a block.
- **Block (7 bits):** gives the cache position in which the block must be stored.
- **Tag (5 bits):** the high-order bits. They are stored with the block in the cache and show which of the **32 memory blocks** that share this position is present.

**Checking for a hit:** the 7-bit block field points to one cache block. The 5 tag bits of the address are compared with the tag stored there. If they match, the word is in the cache. If not, the block must first be read from the main memory.

- **Advantage:** simple and cheap, only one comparison. No replacement algorithm is needed.
- **Disadvantage:** not flexible. Two blocks that are used together may compete for the same position, although the rest of the cache is empty. This is **contention**.

### (b) Associative mapping

A main memory block can be placed into **any cache block position**. So the address has only two fields: **Tag (12 bits)** and **Word (4 bits)**.

:::fig Associative-mapped cache: block j may go to any position
type: draw
size: 460 185
text 130 173 "Cache" center bold size=7.2
poly 93 152.6 167 152.6 167 167.6 93 167.6 thin fill=blue
text 130 157.7 "Block 0" center size=6.8
poly 93 137.6 167 137.6 167 152.6 93 152.6 thin fill=blue
text 130 142.7 "Block 1" center size=6.8
poly 93 122.6 167 122.6 167 137.6 93 137.6 thin fill=white
text 130 127.7 "..." center size=6.8
poly 93 107.6 167 107.6 167 122.6 93 122.6 thin fill=blue
text 130 112.7 "Block 127" center size=6.8
poly 67 152.6 93 152.6 93 167.6 67 167.6 thin fill=blue
text 80 157.8 "tag" center size=6.4
poly 67 137.6 93 137.6 93 152.6 67 152.6 thin fill=blue
text 80 142.8 "tag" center size=6.4
poly 67 122.6 93 122.6 93 137.6 67 137.6 thin fill=white
poly 67 107.6 93 107.6 93 122.6 67 122.6 thin fill=blue
text 80 112.8 "tag" center size=6.4
text 340 173 "Main memory" center bold size=7.2
poly 295 152.6 385 152.6 385 167.6 295 167.6 thin fill=cream
text 340 157.7 "Block 0" center size=6.8
poly 295 137.6 385 137.6 385 152.6 295 152.6 thin fill=cream
text 340 142.7 "Block 1" center size=6.8
poly 295 122.6 385 122.6 385 137.6 295 137.6 thin fill=white
text 340 127.7 "..." center size=6.8
poly 295 107.6 385 107.6 385 122.6 295 122.6 thin fill=pink
text 340 112.7 "Block j" center size=6.8
poly 295 92.6 385 92.6 385 107.6 295 107.6 thin fill=white
text 340 97.7 "..." center size=6.8
poly 295 77.6 385 77.6 385 92.6 295 92.6 thin fill=cream
text 340 82.7 "Block 4095" center size=6.8
arrow 294 115.1 168 160.1 red
arrow 294 115.1 168 145.1 red
arrow 294 115.1 168 115.1 red
text 230 38 "main memory address (16 bits)" center italic size=6.8
poly 130 15.6 274 15.6 274 31.6 130 31.6 thin fill=pink
text 202 21.1 "Tag" center bold size=7
text 202 7 "12 bits" center size=6.6
poly 274 15.6 330 15.6 330 31.6 274 31.6 thin fill=cream
text 302 21.1 "Word" center bold size=7
text 302 7 "4 bits" center size=6.6
:::

The tag bits of an address are compared with the tag bits of **every block** in the cache. All 128 comparisons are done at the same time. This is an **associative search**.

- **Advantage:** full freedom in choosing the position, so the space in the cache is used best. A block is removed only when the cache is full.
- **Disadvantage:** high cost, because 128 tags must be searched in parallel. A replacement algorithm is needed.

### (c) Set-associative mapping

This is a **combination** of the other two. The blocks of the cache are grouped into **sets**. A memory block can go into **any block of one particular set**.

Take **two blocks per set**. The cache then has 64 sets. The memory blocks 0, 64, 128, ..., 4032 map to set 0, and each can take either of the two places in this set. **Block j goes to set (j modulo 64).**

:::fig Set-associative cache with two blocks per set
type: draw
size: 460 191
text 130 179 "Cache" center bold size=7.2
poly 93 160.1 167 160.1 167 173.6 93 173.6 thin fill=blue
text 130 164.4 "Block 0" center size=6.8
poly 67 160.1 93 160.1 93 173.6 67 173.6 thin fill=blue
text 80 164.5 "tag" center size=6.4
poly 93 146.6 167 146.6 167 160.1 93 160.1 thin fill=blue
text 130 150.9 "Block 1" center size=6.8
poly 67 146.6 93 146.6 93 160.1 67 160.1 thin fill=blue
text 80 151 "tag" center size=6.4
poly 93 133.1 167 133.1 167 146.6 93 146.6 thin fill=cream
text 130 137.4 "Block 2" center size=6.8
poly 67 133.1 93 133.1 93 146.6 67 146.6 thin fill=cream
text 80 137.5 "tag" center size=6.4
poly 93 119.6 167 119.6 167 133.1 93 133.1 thin fill=cream
text 130 123.9 "Block 3" center size=6.8
poly 67 119.6 93 119.6 93 133.1 67 133.1 thin fill=cream
text 80 124 "tag" center size=6.4
poly 93 106.1 167 106.1 167 119.6 93 119.6 thin fill=white
text 130 110.4 "..." center size=6.8
poly 67 106.1 93 106.1 93 119.6 67 119.6 thin fill=white
poly 93 92.6 167 92.6 167 106.1 93 106.1 thin fill=green
text 130 96.9 "Block 126" center size=6.8
poly 67 92.6 93 92.6 93 106.1 67 106.1 thin fill=green
text 80 97 "tag" center size=6.4
poly 93 79.1 167 79.1 167 92.6 93 92.6 thin fill=green
text 130 83.4 "Block 127" center size=6.8
poly 67 79.1 93 79.1 93 92.6 67 92.6 thin fill=green
text 80 83.5 "tag" center size=6.4
text 62 157.5 "Set 0" right bold size=7
text 62 130.5 "Set 1" right bold size=7
text 62 90 "Set 63" right bold size=7
text 340 179 "Main memory" center bold size=7.2
poly 295 160.1 385 160.1 385 173.6 295 173.6 thin fill=blue
text 340 164.4 "Block 0" center size=6.8
poly 295 146.6 385 146.6 385 160.1 295 160.1 thin fill=cream
text 340 150.9 "Block 1" center size=6.8
poly 295 133.1 385 133.1 385 146.6 295 146.6 thin fill=white
text 340 137.4 "..." center size=6.8
poly 295 119.6 385 119.6 385 133.1 295 133.1 thin fill=green
text 340 123.9 "Block 63" center size=6.8
poly 295 106.1 385 106.1 385 119.6 295 119.6 thin fill=blue
text 340 110.4 "Block 64" center size=6.8
poly 295 92.6 385 92.6 385 106.1 295 106.1 thin fill=cream
text 340 96.9 "Block 65" center size=6.8
poly 295 79.1 385 79.1 385 92.6 295 92.6 thin fill=white
text 340 83.4 "..." center size=6.8
poly 295 65.6 385 65.6 385 79.1 295 79.1 thin fill=green
text 340 69.9 "Block 4095" center size=6.8
arrow 294 166.8 168 160.1 navy
arrow 294 153.4 168 133.1 navy
arrow 294 126.4 168 92.6 navy
arrow 294 112.8 168 160.1 red
arrow 294 99.4 168 133.1 red
text 230 38 "main memory address (16 bits)" center italic size=6.8
poly 130 15.6 202 15.6 202 31.6 130 31.6 thin fill=pink
text 166 21.1 "Tag" center bold size=7
text 166 7 "6 bits" center size=6.6
poly 202 15.6 274 15.6 274 31.6 202 31.6 thin fill=blue
text 238 21.1 "Set" center bold size=7
text 238 7 "6 bits" center size=6.6
poly 274 15.6 330 15.6 330 31.6 274 31.6 thin fill=cream
text 302 21.1 "Word" center bold size=7
text 302 7 "4 bits" center size=6.6
:::

The address has the fields **Tag (6 bits), Set (6 bits), Word (4 bits)**. The set field selects the set. The tag is compared with the tags of the **two blocks** of the set. This **two-way associative search** is simple to build.

- The contention of the direct method is reduced, because there are a few choices for the place of a block.
- The hardware is smaller than for the associative method, because only the tags of one set are compared.

A cache with **k blocks per set** is a **k-way set-associative** cache. With one block per set it is the direct-mapped cache; with 128 blocks per set (one set) it is the fully associative cache.

**Valid bit.** Each block has a valid bit that shows whether the block contains valid data. All valid bits are set to 0 when the power is switched on and when new programs and data are loaded from the disk into the main memory. The bit of a block becomes 1 when the block is loaded for the first time. If a main memory block is changed by a source that **bypasses the cache** (such as DMA), its copy in the cache is **stale**, and its valid bit is cleared. For DMA from the memory to the disk with a write-back cache, the changed blocks are first written back (**flushed**) to the main memory.

| Point | Direct | Associative | Set-associative (k-way) |
|---|---|---|---|
| Place of block j | One: j mod (number of blocks) | Any | Any of k blocks in set j mod (number of sets) |
| Address fields | Tag, Block, Word | Tag, Word | Tag, Set, Word |
| Tag, block or set, word (example) | 5, 7, 4 | 12, −, 4 | 6, 6, 4 |
| Tag comparisons | 1 | 128 | 2 |
| Cost | Low | High | Medium |
| Contention | High | None | Low |
| Replacement algorithm | Not needed | Needed | Needed |

:::note Example 11 (where does a word go?)
In the cache above, where is the word with the address 7A31 (hexadecimal) placed in each method?
7A31 = 0111 1010 0011 0001. The memory block is j = 7A3 (hex) = **1955**, and the word is 0001 = 1.
**Direct:** tag 01111 = 15, block 0100011 = 35, word 1. Check: 1955 mod 128 = 35.
**Associative:** tag 0111 1010 0011, any block, word 1.
**Two-way set-associative:** tag 011110 = 30, set 100011 = 35, word 1. Check: 1955 mod 64 = 35.
:::

:::note Example 12 (field widths)
A byte-addressable computer has a main memory of 16 MB and a cache of 16 KB with blocks of 64 bytes. Find the address fields for (a) direct, (b) associative and (c) four-way set-associative mapping.
Address: 16 MB = 2^{24}, so 24 bits. Byte in a block: 64 = 2^{6}, so 6 bits. Cache blocks: 16 KB/64 = 256 = 2^{8}.
(a) Block 8 bits, tag = 24 − 8 − 6 = 10. **Tag 10, block 8, byte 6.**
(b) Tag = 24 − 6 = 18. **Tag 18, byte 6.**
(c) Sets = 256/4 = 64 = 2^{6}. Tag = 24 − 6 − 6 = 12. **Tag 12, set 6, byte 6.**
:::

:::note Example 13 (counting hits)
A small cache has 4 blocks and is empty at the start. The processor uses the memory blocks 0, 4, 0, 4, 1, 0, 8, 4 in this order. Find the hits for direct, two-way set-associative and fully associative mapping. The least recently used (LRU) block is replaced.

| Block used | 0 | 4 | 0 | 4 | 1 | 0 | 8 | 4 | Hits |
|---|---|---|---|---|---|---|---|---|---|
| Direct | miss | miss | miss | miss | miss | miss | miss | miss | **0** |
| Two-way | miss | miss | hit | hit | miss | hit | miss | miss | **3** |
| Associative | miss | miss | hit | hit | miss | hit | miss | hit | **4** |

Direct: the blocks 0, 4 and 8 all go to cache block 0 (j mod 4) and push each other out.
Two-way: 0, 4 and 8 go to set 0 (j mod 2), which has room for two. Block 8 replaces block 4, so the last use of 4 is a miss.
Associative: the four different blocks 0, 4, 1 and 8 all fit.
:::

:::note Common mistakes in this module
- The address saved by an interrupt is that of the **next** instruction, not of the one in execution.
- In a synchronous bus the clock fixes the time of the transfer. In an asynchronous bus the handshake does, and there is no clock.
- Access time and cycle time are different: the cycle time is the time between the starts of two operations.
- Reading a DRAM row refreshes it, but the normal reads are not enough: every row must be refreshed in time.
- When counting chips, first find the chips for one word, then the number of rows, and multiply.
- In set-associative mapping use j mod the **number of sets**, not the number of blocks.
:::

# 4.11 Practice (with answers)

:::panel
1. **What is the difference between SIN and KIRQ?** SIN shows that a character is ready. KIRQ shows that the keyboard interface has requested an interrupt; it is set only if KEN = 1 and SIN = 1.
2. **Which address is saved when an interrupt arrives during instruction i?** The address of instruction i + 1.
3. **In a daisy chain devices 2 and 3 request together. Which is served first?** Device 2: it is closer to the processor.
4. **A processor runs at priority level Which requests are accepted: 3, 4, 5?** Only 5.
5. **IDs 5 (0101) and 6 (0110) take part in distributed arbitration. What are the first and the last pattern?** 0111, then 0110: device 6 wins.
6. **Which three values does a DMA controller need?** Starting address, word count, direction.
7. **A cache has 512 blocks of 32 bytes and addresses of 32 bits. Find the fields for direct mapping.** Byte 5, block 9, tag 18.
8. **The same cache, eight-way set-associative?** 64 sets: byte 5, set 6, tag 21.
9. **Memory block 1000 in the cache of 128 blocks: which position with direct mapping and which set with two-way mapping?** 1000 mod 128 = 104; 1000 mod 64 = 40.
10. **What is a dirty bit?** It shows that a block in a write-back cache was changed and must be written to the main memory before it is replaced.
11. **How many address and data lines does a 64K × 8 memory chip need?** 16 address lines and 8 data lines.
12. **How many 256K × 8 chips make a 1M × 32 memory?** 4 chips in a row and 4 rows: 16 chips.
13. **A burst gives 8 bytes in every cycle of a 133 MHz clock. What is the peak rate? What is it with DDR?** 1064 million bytes per second; DDR doubles it to 2128 million.
14. **Which ROM can be erased with ultraviolet light, and which one in blocks?** EPROM; flash memory.
:::

# Quick Revision

:::panel
- Memory-mapped I/O: devices share the address space; any memory instruction works.
- Interface: address decoder, data register, status register, control circuits.
- Three methods: program-controlled I/O (polling), interrupts, DMA.
- INTR is the OR of all requests; open-drain gates with a pull-up resistor.
- An ISR ends with return-from-interrupt. PC and PS are saved.
- Three ways to stop a second interruption: ignore during the first instruction, clear the enable bit, edge-triggered line.
- Multiple devices: polling, vectored interrupts, nesting with priority, daisy chain, priority groups.
- DMA: starting address, word count, status and control (R/W, Done, IE, IRQ). Cycle stealing or burst mode.
- Bus arbitration: centralized (BR, BG, BBSY) or distributed (IDs on ARB lines, highest wins).
- Hierarchy: registers, L1, L2, main memory, disk.
- Direct: j mod blocks. Associative: anywhere. Set-associative: j mod sets.
- Write-through updates both; write-back uses a dirty bit.
- Synchronous bus: common clock. Asynchronous bus: full handshake with Master-ready and Slave-ready.
- SRAM: latch, six transistors, fast, used for the cache. DRAM: a capacitor, needs refresh, used for the main memory.
- RAS latches the row address, CAS the column address. Fast page mode: new CAS only. SDRAM: clock and bursts. DDR: both clock edges.
- Latency: time to the first word. Bandwidth: bytes in one second.
- ROM, PROM (fuses), EPROM (UV light), EEPROM (electrical), flash (blocks).
:::

# 4.12 Important Exam Questions

:::panel
1. With a neat diagram, explain the I/O interface for an input device. Differentiate between memory-mapped I/O and I/O-mapped I/O.
2. What is program-controlled I/O? Write a program that reads a line of characters and displays it.
3. What is an interrupt? Explain the transfer of control through an interrupt. How does an ISR differ from a subroutine?
4. Explain the interrupt hardware with the open-drain bus line.
5. Explain the methods of enabling and disabling interrupts, and the sequence of events.
6. Explain polling, vectored interrupts and interrupt nesting for multiple devices.
7. Explain the daisy chain and priority groups for simultaneous requests.
8. What is DMA? Explain the registers of a DMA controller and its use in a computer system.
9. What is bus arbitration? Explain centralized and distributed arbitration with diagrams.
10. Draw the memory hierarchy and explain it in terms of speed, size and cost.
11. Explain direct, associative and set-associative mapping with diagrams.
12. Explain locality of reference, write-through, write-back and load-through.
13. Explain the synchronous bus with the timing diagram of an input transfer.
14. Explain the asynchronous bus and the handshake with a timing diagram. Compare it with the synchronous bus.
15. Explain the internal organization of a memory chip with a diagram.
16. Explain the static RAM cell and the CMOS memory cell. How are they read and written?
17. Explain the dynamic RAM cell and the internal organization of a 2M × 8 dynamic memory chip.
18. Explain synchronous DRAM, latency and bandwidth, and DDR SDRAM.
19. Explain the types of read-only memories: ROM, PROM, EPROM, EEPROM and flash memory.
:::
