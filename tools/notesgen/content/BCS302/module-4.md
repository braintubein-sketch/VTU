---
code: BCS302
subject: Digital Design and Computer Organization
scheme: VTU 2022 Scheme
module: 4
title: Input/Output Organization and Cache Memories
syllabus: Input/output Organization: Accessing I/O Devices, Interrupts - Interrupt Hardware, Enabling and Disabling Interrupts, Handling Multiple Devices, Direct Memory Access: Bus Arbitration, Speed, size and Cost of memory systems. Cache Memories - Mapping Functions. (Text book 2: Carl Hamacher, Zvonko Vranesic, Safwat Zaky, Computer Organization, 5th edition: 4.1, 4.2.1, 4.2.2, 4.2.3, 4.4, 5.4, 5.5.1)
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

# 4.5 Speed, Size and Cost of Memory Systems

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

# 4.6 Cache Memories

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

## 4.6.1 Read and write operations

The processor does not know that there is a cache. It sends Read and Write requests with memory addresses. The cache control circuit finds out whether the word is in the cache.

- **Read hit or write hit:** the word is in the cache. For a read, the word is taken from the cache, and the main memory is not used.
- **Write hit, write-through:** the cache and the main memory are updated **at the same time**. It is simple, but there are unnecessary writes if a word changes many times.
- **Write hit, write-back (copy-back):** only the cache is updated, and the block is marked with a **dirty (modified) bit**. The main memory is updated later, when the block is removed from the cache. The whole block is then written back, even if only one word was changed.
- **Read miss:** the word is not in the cache. The block that contains it is copied from the main memory into the cache, and then the word is sent to the processor. With **load-through (early restart)** the word is sent to the processor as soon as it is read, without waiting for the rest of the block.
- **Write miss:** with write-through the word is written directly into the main memory. With write-back the block is first brought into the cache, and then the word in the cache is overwritten.

:::note Example 5 (gain from a cache)
A cache access takes 2 ns. On a miss, 50 ns are needed to get the word. The hit rate is 95%. Find the average access time.
t_{avg} = 0.95 × 2 + 0.05 × 50 = 1.9 + 2.5 = **4.4 ns**, more than ten times faster than 50 ns.
:::

## 4.6.2 Mapping functions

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

:::note Example 6 (where does a word go?)
In the cache above, where is the word with the address 7A31 (hexadecimal) placed in each method?
7A31 = 0111 1010 0011 0001. The memory block is j = 7A3 (hex) = **1955**, and the word is 0001 = 1.
**Direct:** tag 01111 = 15, block 0100011 = 35, word 1. Check: 1955 mod 128 = 35.
**Associative:** tag 0111 1010 0011, any block, word 1.
**Two-way set-associative:** tag 011110 = 30, set 100011 = 35, word 1. Check: 1955 mod 64 = 35.
:::

:::note Example 7 (field widths)
A byte-addressable computer has a main memory of 16 MB and a cache of 16 KB with blocks of 64 bytes. Find the address fields for (a) direct, (b) associative and (c) four-way set-associative mapping.
Address: 16 MB = 2^{24}, so 24 bits. Byte in a block: 64 = 2^{6}, so 6 bits. Cache blocks: 16 KB/64 = 256 = 2^{8}.
(a) Block 8 bits, tag = 24 − 8 − 6 = 10. **Tag 10, block 8, byte 6.**
(b) Tag = 24 − 6 = 18. **Tag 18, byte 6.**
(c) Sets = 256/4 = 64 = 2^{6}. Tag = 24 − 6 − 6 = 12. **Tag 12, set 6, byte 6.**
:::

:::note Example 8 (counting hits)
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

# 4.7 Practice (with answers)

:::panel
1. **What is the difference between SIN and KIRQ?** SIN shows that a character is ready. KIRQ shows that the keyboard interface has requested an interrupt; it is set only if KEN = 1 and SIN = 1.
2. **Which address is saved when an interrupt arrives during instruction i?** The address of instruction i + 1.
3. **In a daisy chain devices 2 and 3 request together. Which is served first?** Device 2: it is closer to the processor.
4. **A processor runs at priority level 4. Which requests are accepted: 3, 4, 5?** Only 5.
5. **IDs 5 (0101) and 6 (0110) take part in distributed arbitration. What are the first and the last pattern?** 0111, then 0110: device 6 wins.
6. **Which three values does a DMA controller need?** Starting address, word count, direction.
7. **A cache has 512 blocks of 32 bytes and addresses of 32 bits. Find the fields for direct mapping.** Byte 5, block 9, tag 18.
8. **The same cache, eight-way set-associative?** 64 sets: byte 5, set 6, tag 21.
9. **Memory block 1000 in the cache of 128 blocks: which position with direct mapping and which set with two-way mapping?** 1000 mod 128 = 104; 1000 mod 64 = 40.
10. **What is a dirty bit?** It shows that a block in a write-back cache was changed and must be written to the main memory before it is replaced.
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
:::

# 4.8 Important Exam Questions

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
:::
