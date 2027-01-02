---
code: 1BCS303
subject: Digital Design and Computer Organization
scheme: VTU 2025 Scheme
module: 5
title: Basic Processing Unit and Pipelining
syllabus: Basic Processing Unit: Some Fundamental Concepts: Register Transfers, Performing ALU operations, fetching a word from Memory, Storing a word in memory. Execution of a Complete Instruction, Multiple Bus Organization, Hardwired Control. Pipelining: Basic concepts, Role of Cache memory, Pipeline Performance. (Text book 2: Carl Hamacher, Zvonko Vranesic, Safwat Zaky, Computer Organization, 5th edition: 7.1 to 7.4, 8.1)
---

# 5.1 Some Fundamental Concepts

The **processing unit** executes machine instructions and coordinates the work of the other units. It is also called the **instruction set processor (ISP)** or simply the **processor**; the older name is central processing unit (CPU).

To execute a program, the processor fetches **one instruction at a time**. Instructions are fetched from successive memory locations until a branch or a jump instruction is executed. The **program counter (PC)** holds the address of the next instruction, and the **instruction register (IR)** holds the instruction that is being executed.

Assume that each instruction is one word of 4 bytes and that the memory is byte-addressable. To execute an instruction, the processor does three steps:

1. **Fetch** the contents of the memory location pointed to by the PC and load them into the IR: **IR ← [[PC]]**
2. **Increase the PC** by 4: **PC ← [PC] + 4**
3. **Carry out the actions** given by the instruction in the IR.

Steps 1 and 2 are the **fetch phase**. Step 3 is the **execution phase**.

## 5.1.1 Single-bus organization of the datapath

The registers, the arithmetic and logic unit (ALU) and the paths that connect them are together called the **datapath**. In the simplest organization, all of them are connected by a **single common bus** inside the processor. This internal bus is different from the external bus that connects the processor to the memory and the I/O devices.

:::fig Single-bus organization of the datapath inside a processor
type: draw
size: 460 267.4
line 262 7 262 251 navy thick
text 262 255.4 "internal processor bus" center italic size=7
poly 141 228 203 228 203 246 141 246 thin fill=blue
text 172 234.3 "PC" center bold size=7.4
poly 141 202 203 202 203 220 141 220 thin fill=blue
text 172 208.3 "MAR" center bold size=7.4
poly 141 176 203 176 203 194 141 194 thin fill=blue
text 172 182.3 "MDR" center bold size=7.4
poly 141 148 203 148 203 166 141 166 thin fill=blue
text 172 154.3 "Y" center bold size=7.4
poly 204 237 209.5 242 209.5 239.5 255.5 239.5 255.5 242 261 237 255.5 232 255.5 234.5 209.5 234.5 209.5 232 thin fill=grey
poly 261 208.5 209.5 208.5 209.5 206 204 211 209.5 216 209.5 213.5 261 213.5 thin fill=grey
poly 204 185 209.5 190 209.5 187.5 255.5 187.5 255.5 190 261 185 255.5 180 255.5 182.5 209.5 182.5 209.5 180 thin fill=grey
poly 261 154.5 209.5 154.5 209.5 152 204 157 209.5 162 209.5 159.5 261 159.5 thin fill=grey
poly 140 208.5 89.5 208.5 89.5 206 84 211 89.5 216 89.5 213.5 140 213.5 thin fill=grey
poly 140 185 134.5 180 134.5 182.5 89.5 182.5 89.5 180 84 185 89.5 190 89.5 187.5 134.5 187.5 134.5 190 thin fill=grey
text 52 212.8 "address" center size=7
text 52 204.2 "lines" center size=7
text 52 186.8 "data" center size=7
text 52 178.2 "lines" center size=7
text 52 160.4 "(memory bus)" center italic size=6.6
line 156 148 156 140 navy
poly 108 122 172 122 172 140 108 140 thin fill=cream
text 140 128.3 "MUX" center bold size=7.4
line 124 147 124 140 navy
text 130 150.4 "constant 4" right size=6.8
arrow 84 131 107 131 navy
text 82 128.4 "Select" right bold size=7
arrow 140 122 140 105 navy
poly 126 105 156 105 162 97 168 105 198 105 180 73 144 73 fill=pink
text 162 82.4 "ALU" center bold size=7.6
text 134 108.4 "A" center size=6.6
pline 262.0 115 184.0 115 navy
arrow 184 115 184 105 navy
text 191 107.4 "B" center size=6.6
arrow 84 89 134 89 navy
text 56 90.9 "ALU control" center size=6.6
text 56 82.3 "(Add, Sub, ...)" center size=6.6
arrow 162 73 162 54 navy
poly 131 35 193 35 193 53 131 53 thin fill=blue
text 162 41.3 "Z" center bold size=7.4
poly 194 46.5 255.5 46.5 255.5 49 261 44 255.5 39 255.5 41.5 194 41.5 thin fill=grey
poly 302 224 422 224 422 250 302 250 thin fill=cream
text 362 238.8 "Instruction decoder" center bold size=7
text 362 230.2 "and control logic" center bold size=7
poly 309 186 371 186 371 204 309 204 thin fill=blue
text 340 192.3 "IR" center bold size=7.4
poly 263 197.5 302.5 197.5 302.5 200 308 195 302.5 190 302.5 192.5 263 192.5 thin fill=grey
arrow 340 205 340 223 navy
arrow 423 237 442 237 navy
text 420 210.4 "control signals" center italic size=6.6
poly 309 150 371 150 371 168 309 168 thin fill=green
text 340 156.3 "R0" center bold size=7.4
poly 263 159 268.5 164 268.5 161.5 302.5 161.5 302.5 164 308 159 302.5 154 302.5 156.5 268.5 156.5 268.5 154 thin fill=grey
poly 309 102 371 102 371 120 309 120 thin fill=green
text 340 108.3 "Rn−1" center bold size=7.4
poly 263 111 268.5 116 268.5 113.5 302.5 113.5 302.5 116 308 111 302.5 106 302.5 108.5 268.5 108.5 268.5 106 thin fill=grey
poly 309 56 371 56 371 74 309 74 thin fill=blue
text 340 62.3 "TEMP" center bold size=7.4
poly 263 65 268.5 70 268.5 67.5 302.5 67.5 302.5 70 308 65 302.5 60 302.5 62.5 268.5 62.5 268.5 60 thin fill=grey
text 340 132.4 "..." center bold size=10
:::

| Part | Function |
|---|---|
| **PC, IR** | Address of the next instruction; present instruction |
| **MAR** | Memory address register. Its input is the internal bus and its output goes to the address lines of the memory bus |
| **MDR** | Memory data register. It has **two inputs and two outputs**: data may be loaded into it from the memory bus or from the internal bus, and sent out to either |
| **R0 to Rn−1** | General-purpose registers. Some may be special: index register, stack pointer |
| **Y, Z, TEMP** | Temporary registers used by the processor during an instruction. The programmer cannot use them |
| **MUX** | Multiplexer. It selects either the output of Y or the **constant 4** as the input A of the ALU |
| **ALU** | Does the arithmetic and logic operations. Input B comes directly from the bus |
| **Instruction decoder and control logic** | Generates the control signals for all the parts, according to the instruction in the IR |

The constant 4 is used to increase the PC. The control signals of the multiplexer are **Select4** and **SelectY**.

An instruction is executed by doing one or more of these operations in some order:

- transfer a word of data from one register to another or to the ALU;
- perform an arithmetic or logic operation and store the result in a register;
- fetch the contents of a memory location and load them into a register;
- store a word of data from a register into a memory location.

The next four sections explain these operations.

## 5.1.2 Register transfers

Instruction execution involves a series of steps in which data are transferred from one register to another. Each register has **two control signals**:

- **Ri_{in}** = 1: the data on the bus are loaded into Ri.
- **Ri_{out}** = 1: the contents of Ri are placed on the bus.

When Ri_{out} = 0, the bus can be used by other registers. **Only one register may put its contents on the bus at a time.** Any number of registers can load from it.

:::fig Input and output gating for the registers
type: draw
size: 460 221.4
line 330 7 330 205 navy thick
text 330 209.4 "internal processor bus" center italic size=7
poly 149 172 211 172 211 194 149 194 thin fill=green
text 180 180.2 "Ri" center bold size=7.8
arrow 211 189 330 189 navy
circle 270 189 4.4 thin fill=cream
line 266.9 185.9 273.1 192.1 thin
line 266.9 192.1 273.1 185.9 thin
text 260.8 196.4 "Ri" left bold size=7.2
text 269.9 194.2 "out" left bold size=5.328
arrow 330 177 211 177 navy
circle 270 177 4.4 thin fill=cream
line 266.9 173.9 273.1 180.1 thin
line 266.9 180.1 273.1 173.9 thin
text 262.9 164.4 "Ri" left bold size=7.2
text 272 162.2 "in" left bold size=5.328
poly 149 132 211 132 211 150 149 150 thin fill=blue
text 180 138.3 "Y" center bold size=7.6
arrow 330 141 211 141 navy
circle 270 141 4.4 thin fill=cream
line 266.9 137.9 273.1 144.1 thin
line 266.9 144.1 273.1 137.9 thin
text 264.1 148.4 "Y" left bold size=7.2
text 270.8 146.2 "in" left bold size=5.328
line 166 132 166 124 navy
poly 118 106 182 106 182 124 118 124 thin fill=cream
text 150 112.3 "MUX" center bold size=7.4
line 134 131 134 124 navy
text 140 134.4 "constant 4" right size=6.8
arrow 94 115 117 115 navy
text 92 112.4 "Select" right bold size=7
arrow 150 106 150 89 navy
poly 136 89 166 89 172 81 178 89 208 89 190 57 154 57 fill=pink
text 172 66.4 "ALU" center bold size=7.6
text 144 92.4 "A" center size=6.6
pline 330.0 99 194.0 99 navy
arrow 194 99 194 89 navy
text 201 91.4 "B" center size=6.6
line 172 57 172 45 navy
circle 172 45 4.4 thin fill=cream
line 168.9 41.9 175.1 48.1 thin
line 168.9 48.1 175.1 41.9 thin
text 180 42.4 "Z" left bold size=7.2
text 186.6 40.2 "in" left bold size=5.328
arrow 172 40.6 172 33 navy
poly 141 14 203 14 203 32 141 32 thin fill=blue
text 172 20.3 "Z" center bold size=7.6
arrow 203 23 330 23 navy
circle 270 23 4.4 thin fill=cream
line 266.9 19.9 273.1 26.1 thin
line 266.9 26.1 273.1 19.9 thin
text 262.1 30.4 "Z" left bold size=7.2
text 268.7 28.2 "out" left bold size=5.328
:::

:::note Example 1 (register transfer)
Transfer the contents of R1 to R4.
Enable the output of R1: **R1_{out} = 1**. The contents of R1 are now on the bus.
Enable the input of R4: **R4_{in} = 1**. The data on the bus are loaded into R4.
Both signals are set in the same clock cycle: **R1_{out}, R4_{in}**
:::

All operations and data transfers take place within time periods defined by the **processor clock**. The control signals are set at the start of the clock cycle. The registers are **edge-triggered flip-flops**: at the next active edge of the clock, the flip-flops of R4 load the data at their inputs. At the same time the control signals R1_{out} and R4_{in} return to 0.

**Input and output gating for one bit of a register.** A two-input multiplexer selects the data for the input of the flip-flop.

:::fig Input and output gating for one bit of a register
type: draw
size: 460 130.4
line 40 121 420 121 navy thick
text 424 118.4 "Bus" left bold size=7.2
poly 122 43 158 43 158 95 122 95 thin fill=cream
text 140 66.4 "MUX" center bold size=6.8
text 127 80.4 "1" center size=6.8
text 127 52.4 "0" center size=6.8
dot 92 121
pline 92.0 121 92.0 83 122.0 83 navy
arrow 140 29 140 43 navy
text 132.9 20.4 "Ri" left bold size=7.2
text 142 18.2 "in" left bold size=5.328
arrow 158 69 200 69 navy
poly 200 43 256 43 256 95 200 95 thin fill=blue
text 208 66.4 "D" center bold size=7.2
text 247 66.4 "Q" center bold size=7.2
pline 200.0 55 206.0 51 200.0 47 thin
line 186 51 200 51 navy
text 184 48.4 "Clock" right size=7
line 256 69 318 69 navy
dot 276 69
pline 276.0 69 276.0 7 92.0 7 92.0 55 122.0 55 navy
poly 318 79 318 59 338 69 fill=green
pline 338.0 69 380.0 69 380.0 121 navy
dot 380 121
arrow 327 35 327 63 navy
text 317.8 26.4 "Ri" left bold size=7.2
text 326.9 24.2 "out" left bold size=5.328
text 338 86.4 "tri-state gate" center italic size=6.6
:::

- If Ri_{in} = 1, the multiplexer selects the data **on the bus**. They are loaded at the clock edge.
- If Ri_{in} = 0, the multiplexer feeds back the **present value** of the flip-flop, so it does not change.
- The output Q is connected to the bus through a **tri-state gate**. If Ri_{out} = 0, the output of the gate is in the high-impedance (electrically disconnected) state. If Ri_{out} = 1, the gate drives the bus to 0 or 1, according to Q.

## 5.1.3 Performing an arithmetic or logic operation

The ALU is a **combinational circuit**. It has no internal storage. It operates on the two operands at its inputs A and B. One operand comes from the multiplexer and the other directly from the bus. The result is stored temporarily in the register **Z**.

Because there is only one bus, two operands cannot be brought at the same time. So the first operand is put into **Y**. The operation **R3 ← [R1] + [R2]** needs three steps:

| Step | Control signals | Action |
|---|---|---|
| 1 | R1_{out}, Y_{in} | The contents of R1 are copied into Y |
| 2 | R2_{out}, SelectY, Add, Z_{in} | The contents of R2 go to input B, Y to input A. The sum is loaded into Z |
| 3 | Z_{out}, R3_{in} | The sum is copied into R3 |

In step 2 the sum appears at the output of the ALU after a delay, and it is stored in Z at the end of the clock cycle. The sum **cannot go directly to R3** in step 2, because the bus is in use for R2 and only one register can use the bus in one clock cycle.

The function of the ALU depends on its **control lines**: Add, Subtract, AND, OR, XOR and so on.

:::note Example 2 (following the values)
R1 = 50, R2 = 30. Show the registers for R3 ← [R1] + [R2].
After step 1: Y = 50. After step 2: Z = 50 + 30 = 80. After step 3: **R3 = 80**.
For R3 ← [R1] − [R2] only step 2 changes: R2_{out}, SelectY, **Subtract**, Z_{in}. The ALU calculates A − B = 50 − 30 = 20.
:::

## 5.1.4 Fetching a word from memory

To fetch a word, the processor gives the address of the memory location and requests a **Read** operation. The word may be an instruction or an operand.

- The processor transfers the address to the **MAR**, whose output is connected to the address lines of the memory bus.
- At the same time it uses the control lines of the memory bus to show that a Read operation is needed.
- When the data arrive from the memory, they are stored in the **MDR**. From there they are transferred to other registers.

:::fig Connections and control signals for the MDR
type: draw
size: 460 112.4
line 90 7 90 95 navy thick
line 370 7 370 95 navy thick
text 90 100.4 "memory bus data lines" center italic size=7
text 370 100.4 "internal processor bus" center italic size=7
poly 193 23 267 23 267 79 193 79 thin fill=green
text 230 48.1 "MDR" center bold size=8
arrow 90 67 192 67 navy
arrow 267 67 370 67 navy
circle 142 67 4.4 thin fill=cream
line 138.9 63.9 145.1 70.1 thin
line 138.9 70.1 145.1 63.9 thin
text 127.6 75.4 "MDR" left bold size=7.2
text 147.1 73.2 "inE" left bold size=5.328
circle 318 67 4.4 thin fill=cream
line 314.9 63.9 321.1 70.1 thin
line 314.9 70.1 321.1 63.9 thin
text 303.7 75.4 "MDR" left bold size=7.2
text 323.1 73.2 "out" left bold size=5.328
arrow 193 35 90 35 navy
arrow 370 35 268 35 navy
circle 142 35 4.4 thin fill=cream
line 138.9 31.9 145.1 38.1 thin
line 138.9 38.1 145.1 31.9 thin
text 125.6 43.4 "MDR" left bold size=7.2
text 145 41.2 "outE" left bold size=5.328
circle 318 35 4.4 thin fill=cream
line 314.9 31.9 321.1 38.1 thin
line 314.9 38.1 321.1 31.9 thin
text 305.7 43.4 "MDR" left bold size=7.2
text 325.2 41.2 "in" left bold size=5.328
:::

The MDR has four control signals. **MDR_{in}** and **MDR_{out}** control the connection to the **internal bus**. **MDR_{inE}** and **MDR_{outE}** control the connection to the **external (memory) bus**.

**Waiting for the memory.** The memory access time varies. If the word is in the cache on the chip, it takes one clock cycle; if it is in the main memory, many cycles. So the processor waits until it receives a signal that shows that the operation has been completed: **MFC (Memory-Function-Completed)**. The addressed device sets MFC to 1 to show that the contents of the location have been read and are on the data lines.

The control signal **WMFC (Wait for MFC)** makes the processor wait for the arrival of the MFC signal.

**Example: Move (R1), R2.** The word whose address is in R1 is read into R2. The actions are:

1. MAR ← [R1]
2. Start a Read operation on the memory bus.
3. Wait for the MFC response from the memory.
4. Load the MDR from the memory bus.
5. R2 ← [MDR]

Some of them can be done together. They need three steps:

| Step | Control signals |
|---|---|
| 1 | R1_{out}, MAR_{in}, Read |
| 2 | MDR_{inE}, WMFC |
| 3 | MDR_{out}, R2_{in} |

:::fig Timing of the memory read operation for Move (R1), R2
type: draw
size: 460 215
text 142 201.4 "step 1" center bold size=7
text 270 201.4 "step 2 (waits for MFC)" center bold size=7
text 398 201.4 "step 3" center bold size=7
line 110 7 110 209 cons
line 174 7 174 209 cons
line 366 7 366 209 cons
line 430 7 430 209 cons
pline 110.0 190 126.0 190 126.0 190 142.0 190 142.0 179 158.0 179 158.0 179 174.0 179 174.0 190 190.0 190 190.0 190 206.0 190 206.0 179 222.0 179 222.0 179 238.0 179 238.0 190 254.0 190 254.0 190 270.0 190 270.0 179 286.0 179 286.0 179 302.0 179 302.0 190 318.0 190 318.0 190 334.0 190 334.0 179 350.0 179 350.0 179 366.0 179 366.0 190 382.0 190 382.0 190 398.0 190 398.0 179 414.0 179 414.0 179 430.0 179 navy
text 104 181.9 "Clock" right bold size=7.2
pline 110.0 169 126.0 169 126.0 169 142.0 169 142.0 169 158.0 169 158.0 169 174.0 169 174.0 158 190.0 158 190.0 158 206.0 158 206.0 158 222.0 158 222.0 158 238.0 158 238.0 158 254.0 158 254.0 158 270.0 158 270.0 158 286.0 158 286.0 158 302.0 158 302.0 158 318.0 158 318.0 158 334.0 158 334.0 158 350.0 158 350.0 158 366.0 158 366.0 158 382.0 158 382.0 158 398.0 158 398.0 158 414.0 158 414.0 158 430.0 158 navy
pline 110.0 127 126.0 127 126.0 127 142.0 127 142.0 127 158.0 127 158.0 127 174.0 127 174.0 116 190.0 116 190.0 116 206.0 116 206.0 116 222.0 116 222.0 116 238.0 116 238.0 116 254.0 116 254.0 116 270.0 116 270.0 116 286.0 116 286.0 116 302.0 116 302.0 116 318.0 116 318.0 116 334.0 116 334.0 116 350.0 116 350.0 116 366.0 116 366.0 116 382.0 116 382.0 116 398.0 116 398.0 116 414.0 116 414.0 116 430.0 116 navy
text 104 118.9 "Read" right bold size=7.2
pline 110.0 95 126.0 95 126.0 95 142.0 95 142.0 95 158.0 95 158.0 95 174.0 95 174.0 106 190.0 106 190.0 106 206.0 106 206.0 106 222.0 106 222.0 106 238.0 106 238.0 106 254.0 106 254.0 106 270.0 106 270.0 106 286.0 106 286.0 106 302.0 106 302.0 106 318.0 106 318.0 106 334.0 106 334.0 106 350.0 106 350.0 106 366.0 106 366.0 95 382.0 95 382.0 95 398.0 95 398.0 95 414.0 95 414.0 95 430.0 95 navy
text 104 97.9 "MR" right bold size=7.2
pline 110.0 74 126.0 74 126.0 74 142.0 74 142.0 74 158.0 74 158.0 74 174.0 74 174.0 85 190.0 85 190.0 85 206.0 85 206.0 85 222.0 85 222.0 85 238.0 85 238.0 85 254.0 85 254.0 85 270.0 85 270.0 85 286.0 85 286.0 85 302.0 85 302.0 85 318.0 85 318.0 85 334.0 85 334.0 85 350.0 85 350.0 85 366.0 85 366.0 74 382.0 74 382.0 74 398.0 74 398.0 74 414.0 74 414.0 74 430.0 74 navy
pline 110.0 32 126.0 32 126.0 32 142.0 32 142.0 32 158.0 32 158.0 32 174.0 32 174.0 32 190.0 32 190.0 32 206.0 32 206.0 32 222.0 32 222.0 32 238.0 32 238.0 32 254.0 32 254.0 32 270.0 32 270.0 32 286.0 32 286.0 32 302.0 32 302.0 32 318.0 32 318.0 43 334.0 43 334.0 43 350.0 43 350.0 43 366.0 43 366.0 32 382.0 32 382.0 32 398.0 32 398.0 32 414.0 32 414.0 32 430.0 32 navy
text 104 34.9 "MFC" right bold size=7.2
pline 110.0 11 126.0 11 126.0 11 142.0 11 142.0 11 158.0 11 158.0 11 174.0 11 174.0 11 190.0 11 190.0 11 206.0 11 206.0 11 222.0 11 222.0 11 238.0 11 238.0 11 254.0 11 254.0 11 270.0 11 270.0 11 286.0 11 286.0 11 302.0 11 302.0 11 318.0 11 318.0 11 334.0 11 334.0 11 350.0 11 350.0 11 366.0 11 366.0 22 382.0 22 382.0 22 398.0 22 398.0 22 414.0 22 414.0 22 430.0 22 navy
text 79.5 160.9 "MAR" left bold size=7.2
text 98.9 158.7 "in" left bold size=5.328
text 75.3 76.9 "MDR" left bold size=7.2
text 94.7 74.7 "inE" left bold size=5.328
text 75.3 13.9 "MDR" left bold size=7.2
text 94.8 11.7 "out" left bold size=5.328
text 104 139.9 "Address" right bold size=7.2
line 110 142.5 174 142.5 navy
poly 174 142.5 178 148 426 148 430 142.5 426 137 178 137 fill=cream
text 302 139.9 "address of the word" center size=6.6
text 104 55.9 "Data" right bold size=7.2
line 110 58.5 302 58.5 navy
poly 302 58.5 306 64 378 64 382 58.5 378 53 306 53 fill=cream
text 342 55.9 "data" center size=6.6
line 382 58.5 430 58.5 navy
:::

In the figure, the output of the MAR is enabled all the time, so the address is on the address lines as soon as it has been loaded. The **Read** signal of step 1 makes the bus interface activate the memory read line **MR** at the beginning of step 2. Then the processor waits. When the data are on the data lines, the memory activates **MFC**. The data are loaded into the MDR at the end of the clock cycle in which MFC is received. In the next cycle MDR_{out} transfers them to R2.

## 5.1.5 Storing a word in memory

The desired address is loaded into the MAR. The data to be written are loaded into the MDR, and a **Write** command is issued.

**Example: Move R2, (R1).** The contents of R2 are stored at the address that is in R1.

| Step | Control signals |
|---|---|
| 1 | R1_{out}, MAR_{in} |
| 2 | R2_{out}, MDR_{in}, Write |
| 3 | MDR_{outE}, WMFC |

As in the case of the read, the **Write** signal makes the memory bus interface issue a write command on the memory bus. The processor stays in step 3 until the memory operation is completed and MFC is received.

| Point | Read (fetch) | Write (store) |
|---|---|---|
| Address | In the MAR | In the MAR |
| Data | Come from the memory into the MDR | Come from a register into the MDR |
| MDR signals | MDR_{inE}, then MDR_{out} | MDR_{in}, then MDR_{outE} |
| Command | Read | Write |
| End | MFC | MFC |

# 5.2 Execution of a Complete Instruction

Take the instruction

```
Add  (R3), R1
```

It adds the contents of the memory location pointed to by R3 to the register R1: **R1 ← [R1] + [[R3]]**. It needs four actions:

1. Fetch the instruction.
2. Fetch the first operand (the contents of the location pointed to by R3).
3. Perform the addition.
4. Load the result into R1.

**Control sequence for the single-bus organization:**

| Step | Control signals |
|---|---|
| 1 | PC_{out}, MAR_{in}, Read, Select4, Add, Z_{in} |
| 2 | Z_{out}, PC_{in}, Y_{in}, WMFC |
| 3 | MDR_{out}, IR_{in} |
| 4 | R3_{out}, MAR_{in}, Read |
| 5 | R1_{out}, Y_{in}, WMFC |
| 6 | MDR_{out}, SelectY, Add, Z_{in} |
| 7 | Z_{out}, R1_{in}, End |

**Explanation:**

- **Step 1.** The contents of the PC are loaded into the MAR and a Read request is sent to the memory. The Select signal is set to **Select4**, so the multiplexer selects the constant 4. It is added to the operand at input B, which is the contents of the PC, and the result is stored in Z.
- **Step 2.** The updated value is moved from Z back into the PC, while the processor waits for the memory. (It is also loaded into Y; this is useful only for branch instructions.)
- **Step 3.** The word that was fetched from the memory is loaded into the IR.
- **Steps 1 to 3 are the instruction fetch phase, which is the same for all instructions.** The instruction decoder then interprets the contents of the IR. This enables the control circuits to activate the signals for steps 4 to 7, the **execution phase**.
- **Step 4.** The contents of R3 are transferred to the MAR and a memory read is started.
- **Step 5.** The contents of R1 are transferred to Y, to prepare for the addition. The processor waits for the operand.
- **Step 6.** The memory operand is available in the MDR. It is placed on the bus and so at input B of the ALU. The contents of Y are at input A by **SelectY**. The sum is stored in Z.
- **Step 7.** The sum is transferred to R1. The **End** signal causes a new instruction fetch cycle to begin, by returning to step 1.

:::fig The seven steps of Add (R3), R1
type: steps
Fetch | Steps 1 to 3. The instruction goes from the memory to the IR and the PC is increased by 4. The same for every instruction
Operand | Steps 4 and 5. The address in R3 goes to the MAR and the operand is read. Meanwhile R1 is copied into Y
Execute | Step 6. The ALU adds the operand in the MDR and the contents of Y. The sum goes to Z
Store | Step 7. The sum is moved from Z to R1 and End starts the next fetch
:::

:::note Example 3 (tracing Add (R3), R1)
The instruction is at address 1000. R3 = 2000, R1 = 50, and memory location 2000 contains 75. Show the registers after each step. (A dash means that the value is not yet known; "Add" stands for the instruction word.)

| After step | PC | MAR | MDR | IR | Y | Z | R1 |
|---|---|---|---|---|---|---|---|
| 1 | 1000 | 1000 | − | − | − | 1004 | 50 |
| 2 | 1004 | 1000 | Add | − | 1004 | 1004 | 50 |
| 3 | 1004 | 1000 | Add | Add | 1004 | 1004 | 50 |
| 4 | 1004 | 2000 | Add | Add | 1004 | 1004 | 50 |
| 5 | 1004 | 2000 | 75 | Add | 50 | 1004 | 50 |
| 6 | 1004 | 2000 | 75 | Add | 50 | 125 | 50 |
| 7 | 1004 | 2000 | 75 | Add | 50 | 125 | **125** |

The contents of location 2000 and of R3 have not changed. The PC already points to the next instruction.
:::

:::note Example 4 (other instructions)
Write the steps after the fetch phase (steps 1 to 3) for these instructions.

| Step | `Add R1, R2` | `Move (R3), R2` | `Move R1, (R3)` |
|---|---|---|---|
| 4 | R1_{out}, Y_{in} | R3_{out}, MAR_{in}, Read | R3_{out}, MAR_{in} |
| 5 | R2_{out}, SelectY, Add, Z_{in} | MDR_{inE}, WMFC | R1_{out}, MDR_{in}, Write |
| 6 | Z_{out}, R2_{in}, End | MDR_{out}, R2_{in}, End | MDR_{outE}, WMFC, End |

The add with registers needs no memory access in its execution phase, so it is the fastest of the three.
:::

## 5.2.1 Branch instructions

A **branch instruction** replaces the contents of the PC with the **branch target address**. This address is usually obtained by adding an **offset X**, which is given in the branch instruction, to the updated value of the PC.

**Control sequence for an unconditional branch:**

| Step | Control signals |
|---|---|
| 1 | PC_{out}, MAR_{in}, Read, Select4, Add, Z_{in} |
| 2 | Z_{out}, PC_{in}, Y_{in}, WMFC |
| 3 | MDR_{out}, IR_{in} |
| 4 | Offset-field-of-IR_{out}, SelectY, Add, Z_{in} |
| 5 | Z_{out}, PC_{in}, End |

The fetch phase ends when the instruction is loaded into the IR in step 3. The updated value of the PC is already in register **Y** (it was loaded there in step 2). In step 4 the offset X is taken from the IR by the decoding circuit, put on the bus, and added to Y. The result, the branch target address, is loaded into the PC in step 5.

The offset X is the **difference between the branch target address and the address immediately following the branch instruction**.

**Conditional branch.** The status of the condition codes must be checked before a new value is loaded into the PC. For **Branch-on-negative (Branch<0)** step 4 is replaced by:

```
4   Offset-field-of-IRout, SelectY, Add, Zin, If N = 0 then End
```

If **N = 0**, the processor returns to step 1 immediately after step 4, and the next instruction in order is fetched. If **N = 1**, step 5 is done and the branch target address is loaded into the PC. So the branch is taken.

:::note Example 5 (branch)
A Branch<0 instruction is at address 1000 with the offset X = −20. What is in the PC at the end for N = 1 and for N = 0?
After step 2: PC = Y = 1004. After step 4: Z = 1004 + (−20) = 984.
**N = 1:** step 5 loads **PC = 984**, the branch is taken. **N = 0:** the instruction ends after step 4 and **PC = 1004**.
:::

:::note Example 6 (counting clock cycles)
The Add (R3), R1 sequence has 7 steps. Each step takes one clock cycle, but a step with WMFC waits for the memory. A memory access takes 4 clock cycles, counted from the step after the Read signal. How long does the instruction take with a 1 GHz clock?
Steps 2 and 5 have WMFC. Each takes 4 cycles in place of 1. Total = 5 × 1 + 2 × 4 = **13 cycles = 13 ns**.
If both words are in the cache (1 cycle), the total is 7 cycles = 7 ns. This shows why a cache is so important.
:::

# 5.3 Multiple-Bus Organization

With a single bus only **one data item can be moved in a clock cycle**. So the control sequences are long. To reduce the number of steps, most commercial processors have **several internal paths** that allow several transfers in parallel.

:::fig Three-bus organization of the datapath
type: draw
size: 450 274
line 70 10 70 262 navy thick
line 330 52 330 262 navy thick
line 386 10 386 262 navy thick
text 70 265.4 "Bus C" center bold size=7.4
text 330 265.4 "Bus A" center bold size=7.4
text 386 265.4 "Bus B" center bold size=7.4
poly 145 235 255 235 255 253 145 253 thin fill=blue
text 200 241.3 "PC" center bold size=7.4
arrow 70 244 145 244 navy
arrow 255 244 386 244 navy
poly 145 210 255 210 255 226 145 226 thin fill=cream
text 200 215.5 "Incrementer" center bold size=7
arrow 215 235 215 226 navy
arrow 185 226 185 235 navy
poly 145 165 255 165 255 199 145 199 thin fill=blue
text 200 183.6 "Register file" center bold size=7.4
text 200 175 "(two outputs, one input)" center bold size=7.4
arrow 70 182 145 182 navy
arrow 255 190 330 190 navy
arrow 255 174 386 174 navy
poly 150 112 150 152 250 160 250 138 240 132 250 126 250 104 fill=pink
text 192 129.4 "ALU" center bold size=8
text 244 146.4 "A" right size=7
text 244 112.4 "B" right size=7
text 154 129.4 "R" left size=7
arrow 150 132 70 132 navy
poly 280 136 304 136 304 162 280 162 thin fill=cream
text 292 146.6 "MUX" center bold size=6.6
arrow 330 154 304 154 navy
arrow 314 143 304 143 navy
text 316 140.4 "4" left bold size=7.2
arrow 280 149 250 149 navy
arrow 386 115 250 115 navy
poly 145 76 255 76 255 92 145 92 thin fill=cream
text 200 81.3 "Instruction decoder" center bold size=7.4
poly 145 54 255 54 255 70 145 70 thin fill=blue
text 200 59.3 "IR" center bold size=7.4
arrow 70 62 145 62 navy
arrow 255 62 386 62 navy
arrow 200 70 200 76 navy
poly 145 32 255 32 255 48 145 48 thin fill=blue
text 200 37.3 "MDR" center bold size=7.4
arrow 70 40 145 40 navy
arrow 255 40 386 40 navy
poly 145 10 255 10 255 26 145 26 thin fill=blue
text 200 15.3 "MAR" center bold size=7.4
arrow 70 18 145 18 navy
pline 255.0 36.0 268.0 36.0 268.0 30.0 290.0 30.0 navy
arrow 282 30 296 30 navy
text 299 27.4 "memory data" left size=6.6
arrow 255 16 296 16 navy
text 299 13.4 "address" left size=6.6
:::

**The three-bus organization:**

- All the general-purpose registers are combined into one block, the **register file**. It has **three ports**. The two output ports let two different registers be read at the same time, and their contents go to **bus A** and **bus B**. The third port loads the data from **bus C** into a third register in the **same clock cycle**.
- Buses A and B bring the operands to the inputs A and B of the **ALU**. The result goes to its destination over bus C.
- The ALU can also pass one operand unchanged to bus C. The control signals for this are **R = A** and **R = B**.
- So the registers **Y and Z are not needed** any more.
- An **incrementer** unit adds 4 to the PC, so the main ALU is free during the fetch. The constant 4 at the ALU multiplexer is still useful, for example to increase the memory address when several words are loaded or stored.

**Control sequence for `Add R4, R5, R6`** (R6 ← [R4] + [R5]):

| Step | Control signals |
|---|---|
| 1 | PC_{out}, R = B, MAR_{in}, Read, IncPC |
| 2 | WMFC |
| 3 | MDR_{outB}, R = B, IR_{in} |
| 4 | R4_{outA}, R5_{outB}, SelectA, Add, R6_{in}, End |

- **Step 1.** The contents of the PC pass through the ALU (R = B) to MAR, and a memory read starts. At the same time the PC is increased by 4 with IncPC.
- **Step 2.** The processor waits for MFC and loads the data into MDR.
- **Step 3.** The instruction goes from MDR to IR over bus B and the ALU.
- **Step 4.** The instruction is decoded, and the **addition is done in this one step**: both operands are read and the sum is written in the same cycle.

Giving more paths for data transfer **reduces the number of clock cycles** that an instruction needs.

:::note Example 7 (single bus against three buses)
Write the execution steps of R6 ← [R4] + [R5] for the single-bus datapath, and compare the total number of steps.
Single bus: step 4: R4_{out}, Y_{in}; step 5: R5_{out}, SelectY, Add, Z_{in}; step 6: Z_{out}, R6_{in}, End. Total = 3 + 3 = **6 steps**.
Three buses: 3 + 1 = **4 steps**. If every step takes one clock cycle, the instruction is 6/4 = **1.5 times** as fast.
:::

# 5.4 Hardwired Control

To execute instructions the processor must make the control signals in the right sequence. There are two ways to do this: **hardwired control** and **microprogrammed control**. In hardwired control the signals come from a fixed circuit of gates, flip-flops, counters and decoders.

Look again at the control sequence of an instruction. Each step is done in one clock period. So a **counter** can keep track of the steps: each count corresponds to one control step. The required control signals are decided by:

1. the contents of the **control step counter**;
2. the contents of the **instruction register (IR)**;
3. the contents of the **condition code flags**;
4. **external input signals**, such as MFC and interrupt requests.

:::fig Organization of a hardwired control unit
type: draw
size: 450 122
poly 44 92 136 92 136 116 44 116 thin fill=cream
text 90 101.5 "Control step counter" center bold size=7
arrow 14 104 44 104 navy
text 28 107.4 "CLK" center bold size=7
poly 175 38 295 38 295 78 175 78 thin fill=blue
text 235 55.2 "Decoder / encoder" center bold size=7.8
pline 90.0 92.0 90.0 58.0 160.0 58.0 navy
arrow 160 58 175 58 navy
poly 200 94 270 94 270 114 200 114 thin fill=green
text 235 101.3 "IR" center bold size=7.6
arrow 235 94 235 78 navy
arrow 372 70 295 70 navy
text 376 67.4 "External inputs" left size=7.2
arrow 372 46 295 46 navy
text 376 43.4 "Condition codes" left size=7.2
arrow 195 38 195 20 navy
arrow 208 38 208 20 navy
arrow 221 38 221 20 navy
arrow 262 38 262 20 navy
arrow 275 38 275 20 navy
text 242 25.4 "..." center bold size=10
text 235 8.4 "Control signals" center bold size=7.4
:::

The **decoder/encoder** block is a combinational circuit that gives the control outputs from the states of all its inputs. If the decoding and the encoding are separated, the block diagram becomes more detailed.

:::fig Separation of the decoding and encoding functions
type: draw
size: 450 178
poly 155 146 255 146 255 166 155 166 thin fill=cream
text 205 153.4 "Control step counter" center bold size=7.2
arrow 110 156 155 156 navy
text 106 153.4 "CLK" right bold size=7.2
arrow 300 156 255 156 navy
text 304 153.4 "Reset" left bold size=7.2
poly 155 112 255 112 255 132 155 132 thin fill=blue
text 205 119.3 "Step decoder" center bold size=7.4
arrow 205 146 205 132 navy
poly 145 40 265 40 265 84 145 84 thin fill=blue
text 205 59.1 "Encoder" center bold size=8
poly 18 68 58 68 58 92 18 92 thin fill=green
text 38 77.3 "IR" center bold size=7.6
poly 76 31 120 31 120 93 76 93 thin fill=blue
text 98 68.1 "Instruc-" center bold size=7
text 98 59.5 "tion" center bold size=7
text 98 50.9 "decoder" center bold size=7
arrow 58 80 76 80 navy
arrow 170 112 170 84 navy
text 174 97.4 "T_{1}" left size=7
arrow 192 112 192 84 navy
text 196 97.4 "T_{2}" left size=7
arrow 240 112 240 84 navy
text 244 97.4 "T_{n}" left size=7
text 222 95.4 "..." center bold size=9
arrow 120 78 145 78 navy
text 132 80.4 "INS_{1}" center size=5.6
arrow 120 64 145 64 navy
text 132 66.4 "INS_{2}" center size=5.6
arrow 120 46 145 46 navy
text 132 48.4 "INS_{m}" center size=5.6
arrow 340 74 265 74 navy
text 344 71.4 "External inputs" left size=7.2
arrow 340 52 265 52 navy
text 344 49.4 "Condition codes" left size=7.2
arrow 165 40 165 22 navy
arrow 180 40 180 22 navy
arrow 195 40 195 22 navy
text 180 11.4 "Control signals" center bold size=7.2
arrow 226 40 226 22 navy
text 226 11.4 "Run" center bold size=7.2
pline 252.0 40.0 252.0 16.0 420.0 16.0 420.0 170.0 276.0 170.0 276.0 158.0 navy
arrow 276 164 276 156.5 navy
text 262 21.4 "End" left bold size=7.2
:::

- The **step decoder** has a separate signal line T_{1}, T_{2}, … for each step in the control sequence.
- The **instruction decoder** has a separate line for each machine instruction. For any instruction in the IR, one of the lines INS_{1} to INS_{m} is 1 and all the others are 0.
- The **encoder** combines its input signals to make the individual control signals Y_{in}, PC_{out}, Add, End and so on.

**Example of the encoder logic.** The signal Z_{in} is needed in step 1 of every instruction, in step 6 of an Add instruction and in step 4 of an unconditional branch. So

**Z_{in} = T_{1} + T_{6} · Add + T_{4} · Branch + …**

:::fig Generation of the control signal Zin
type: draw
size: 450 92
text 130 69.4 "T_{1}" right bold size=7.4
line 134 72 174 72 navy
pline 174.0 72.0 200.0 72.0 200.0 54.0 262.0 54.0 navy
poly 150 37 165 37 166.6 37.1 168.1 37.5 169.5 38.2 170.8 39.1 171.9 40.2 172.8 41.5 173.5 42.9 173.9 44.4 174 46 173.9 47.6 173.5 49.1 172.8 50.5 171.9 51.8 170.8 52.9 169.5 53.8 168.1 54.5 166.6 54.9 165 55 150 55 fill=blue
line 134 50.5 150 50.5 navy
text 130 47.9 "T_{6}" right bold size=7
line 134 41.5 150 41.5 navy
text 130 38.9 "Add" right bold size=7
pline 174.0 46.0 209.0 46.0 209.0 46.0 262.0 46.0 navy
poly 150 11 165 11 166.6 11.1 168.1 11.5 169.5 12.2 170.8 13.1 171.9 14.2 172.8 15.5 173.5 16.9 173.9 18.4 174 20 173.9 21.6 173.5 23.1 172.8 24.5 171.9 25.8 170.8 26.9 169.5 27.8 168.1 28.5 166.6 28.9 165 29 150 29 fill=blue
line 134 24.5 150 24.5 navy
text 130 21.9 "T_{4}" right bold size=7
line 134 15.5 150 15.5 navy
text 130 12.9 "Branch" right bold size=7
pline 174.0 20.0 200.0 20.0 200.0 38.0 262.0 38.0 navy
poly 260 59.5 263 59.4 266 59.2 269 58.7 272 57.9 275 56.8 278 55.3 281 53.6 284 51.4 287 48.9 290 46 290 46 287 43.1 284 40.6 281 38.4 278 36.7 275 35.2 272 34.1 269 33.3 266 32.8 263 32.6 260 32.5 262.2 35.9 263.8 39.2 264.7 42.6 265 46 264.7 49.4 263.8 52.8 262.2 56.1 fill=blue
line 260 46 265 46 navy
line 290 46 334 46 navy
text 338 43.4 "Z_{in}" left bold size=7.8
:::

The signal **End** starts a new fetch cycle by resetting the step counter to its first value:

**End = T_{7} · Add + T_{5} · Branch + (T_{5} · N + T_{4} · N′) · Branch<0 + …**

:::fig Generation of the control signal End
type: draw
size: 450 134
poly 150 105 165 105 166.6 105.1 168.1 105.5 169.5 106.2 170.8 107.1 171.9 108.2 172.8 109.5 173.5 110.9 173.9 112.4 174 114 173.9 115.6 173.5 117.1 172.8 118.5 171.9 119.8 170.8 120.9 169.5 121.8 168.1 122.5 166.6 122.9 165 123 150 123 fill=blue
line 134 118.5 150 118.5 navy
text 130 115.9 "T_{7}" right bold size=7
line 134 109.5 150 109.5 navy
text 130 106.9 "Add" right bold size=7
pline 174.0 114.0 200.0 114.0 200.0 78.0 262.0 78.0 navy
poly 150 73 165 73 166.6 73.1 168.1 73.5 169.5 74.2 170.8 75.1 171.9 76.2 172.8 77.5 173.5 78.9 173.9 80.4 174 82 173.9 83.6 173.5 85.1 172.8 86.5 171.9 87.8 170.8 88.9 169.5 89.8 168.1 90.5 166.6 90.9 165 91 150 91 fill=blue
line 134 86.5 150 86.5 navy
text 130 83.9 "T_{5}" right bold size=7
line 134 77.5 150 77.5 navy
text 130 74.9 "Branch" right bold size=7
pline 174.0 82.0 209.0 82.0 209.0 70.0 262.0 70.0 navy
poly 150 37.5 161.5 37.5 163.7 37.7 165.8 38.3 167.8 39.2 169.5 40.4 171.1 42 172.3 43.8 173.2 45.7 173.8 47.8 174 50 173.8 52.2 173.2 54.3 172.3 56.2 171.1 58 169.5 59.6 167.8 60.8 165.8 61.7 163.7 62.3 161.5 62.5 150 62.5 fill=blue
line 134 59 150 59 navy
text 130 56.4 "T_{5}" right bold size=6.6
line 134 50 150 50 navy
text 130 47.4 "N" right bold size=6.6
line 134 41 150 41 navy
text 130 38.4 "Branch<0" right bold size=6.6
pline 174.0 50.0 209.0 50.0 209.0 62.0 262.0 62.0 navy
poly 150 5.5 161.5 5.5 163.7 5.7 165.8 6.3 167.8 7.2 169.5 8.4 171.1 10 172.3 11.8 173.2 13.7 173.8 15.8 174 18 173.8 20.2 173.2 22.3 172.3 24.2 171.1 26 169.5 27.6 167.8 28.8 165.8 29.7 163.7 30.3 161.5 30.5 150 30.5 fill=blue
line 134 27 150 27 navy
text 130 24.4 "T_{4}" right bold size=6.6
line 134 18 150 18 navy
text 130 15.4 "N′" right bold size=6.6
line 134 9 150 9 navy
text 130 6.4 "Branch<0" right bold size=6.6
pline 174.0 18.0 200.0 18.0 200.0 54.0 262.0 54.0 navy
poly 260 84 263 83.9 266 83.6 269 82.9 272 81.8 275 80.3 278 78.4 281 76.1 284 73.2 287 69.9 290 66 290 66 287 62.1 284 58.8 281 55.9 278 53.6 275 51.7 272 50.2 269 49.1 266 48.4 263 48.1 260 48 262.2 52.5 263.8 57 264.7 61.5 265 66 264.7 70.5 263.8 75 262.2 79.5 fill=blue
line 260 66 265 66 navy
line 290 66 334 66 navy
text 338 63.4 "End" left bold size=7.8
:::

**The Run signal.** When Run = 1, the counter is increased by one at the end of every clock cycle. When **Run = 0, the counter stops counting**. This is needed whenever WMFC is issued: the processor must wait for the reply from the memory.

The control hardware can be seen as a **state machine** that changes from one state to another in every clock cycle, depending on the IR, the condition codes and the external inputs. The sequence is fixed by the wiring of the logic elements, and this gives the name **hardwired**.

- **Advantage:** it can work at **high speed**.
- **Disadvantage:** it has **little flexibility**. A change of the instruction set means a new circuit, and the complexity of the instruction set that it can implement is limited.

| Point | Hardwired control | Microprogrammed control |
|---|---|---|
| Control signals come from | Gates, flip-flops, decoders | Control words stored in a control memory |
| Speed | Faster | Slower |
| Changes | Difficult: new wiring | Easy: new microprogram |
| Complex instruction set | Difficult | Easier |
| Typical use | RISC processors | CISC processors |

:::note Example 8 (logic for other signals)
Use only the control sequences of Add (R3), R1 and of the unconditional branch. Write the logic functions for PC_{in}, Y_{in}, MAR_{in} and Z_{out}.
PC_{in} is used in step 2 of both, and in step 5 of the branch: **PC_{in} = T_{2} + T_{5} · Branch**.
Y_{in} is used in step 2 of both, and in step 5 of Add: **Y_{in} = T_{2} + T_{5} · Add**.
MAR_{in} is used in step 1 of both, and in step 4 of Add: **MAR_{in} = T_{1} + T_{4} · Add**.
Z_{out} is used in step 2 of both, in step 7 of Add and in step 5 of the branch: **Z_{out} = T_{2} + T_{7} · Add + T_{5} · Branch**.
:::

## 5.4.1 A complete processor

A complete processor contains more than one datapath and a control unit:

:::fig Block diagram of a complete processor
type: draw
size: 450 186
poly 60 66 390 66 390 180 60 180 thin fill=grey
text 70 169.4 "Processor" left bold size=7.6
poly 75 139 165 139 165 161 75 161 thin fill=blue
text 120 147.4 "Instruction unit" center bold size=7.2
poly 186 139 270 139 270 161 186 161 thin fill=pink
text 228 147.4 "Integer unit" center bold size=7.2
poly 286 139 378 139 378 161 286 161 thin fill=pink
text 332 151.8 "Floating-point" center bold size=7
text 332 143.2 "unit" center bold size=7
poly 75 97 165 97 165 119 75 119 thin fill=cream
text 120 109.7 "Instruction" center bold size=7.2
text 120 101.1 "cache" center bold size=7.2
poly 220 97 340 97 340 119 220 119 thin fill=cream
text 280 105.4 "Data cache" center bold size=7.2
poly 160 70 290 70 290 86 160 86 thin fill=green
text 225 75.4 "Bus interface" center bold size=7.2
arrow 120 119 120 139 navy
arrow 165 150 186 150 navy
pline 150.0 139.0 150.0 130.0 332.0 130.0 332.0 135.0 navy
arrow 332 132 332 139 navy
arrow 228 139 240 119 navy
arrow 240 119 228 139 navy
arrow 345 139 320 119 navy
arrow 320 119 345 139 navy
arrow 190 86 130 97 navy
arrow 260 86 275 97 navy
arrow 275 97 260 86 navy
line 40 46 410 46 navy thick
text 414 43.4 "System" left size=7
text 414 35.4 "bus" left size=7
arrow 225 70 225 46 navy
arrow 225 46 225 70 navy
poly 90 8 190 8 190 28 90 28 thin fill=green
text 140 15.3 "Main memory" center bold size=7.4
poly 260 8 360 8 360 28 260 28 thin fill=green
text 310 15.3 "Input/output" center bold size=7.4
arrow 140 28 140 46 navy
arrow 140 46 140 28 navy
arrow 310 28 310 46 navy
arrow 310 46 310 28 navy
:::

- The **instruction unit** fetches instructions from an instruction cache, or from the main memory when they are not yet in the cache.
- There are separate units for **integer data** and for **floating-point data**. Each can be organized like the datapaths shown before.
- A **data cache** is placed between these units and the main memory. Many processors use separate caches for instructions and data. Others use one cache for both.
- The processor is connected to the **system bus**, and so to the rest of the computer, by a **bus interface**.
- To increase the speed further, several integer and floating-point units may be used.

# 5.5 Pipelining: Basic Concepts

The speed of execution of programs can be improved in two ways:

- use **faster circuit technology** for the processor and the main memory;
- arrange the hardware so that **more than one operation can be performed at the same time**.

In the second way, the number of operations performed in a second is increased, although the time needed for any one operation does not change. **Pipelining** is a very effective way to do this. It is like an **assembly line** in a car factory: each station does one part of the work, and several cars are on the line at the same time.

## 5.5.1 Two-stage pipeline

The processor executes a program by fetching and executing instructions one after another. Let **F_{i}** and **E_{i}** be the fetch and execute steps for the instruction **I_{i}**.

:::fig (a) Sequential execution, (b) hardware, (c) pipelined execution in two stages
type: draw
size: 460 214.6
text 60 197 "(a)" center bold size=7.4
poly 100 190.6 144 190.6 144 208.6 100 208.6 thin fill=blue
text 122 196.9 "F1" center bold size=7.4
poly 144 190.6 188 190.6 188 208.6 144 208.6 thin fill=pink
text 166 196.9 "E1" center bold size=7.4
poly 188 190.6 232 190.6 232 208.6 188 208.6 thin fill=blue
text 210 196.9 "F2" center bold size=7.4
poly 232 190.6 276 190.6 276 208.6 232 208.6 thin fill=pink
text 254 196.9 "E2" center bold size=7.4
poly 276 190.6 320 190.6 320 208.6 276 208.6 thin fill=blue
text 298 196.9 "F3" center bold size=7.4
poly 320 190.6 364 190.6 364 208.6 320 208.6 thin fill=pink
text 342 196.9 "E3" center bold size=7.4
arrow 368 199.6 392 199.6 thin
text 396 197 "time" left italic size=6.8
text 60 145 "(b)" center bold size=7.4
poly 108 130.6 192 130.6 192 164.6 108 164.6 thin fill=blue
text 150 149.3 "Instruction" center bold size=7.2
text 150 140.7 "fetch unit" center bold size=7.2
poly 239 130.6 261 130.6 261 164.6 239 164.6 thin fill=grey
poly 308 130.6 392 130.6 392 164.6 308 164.6 thin fill=pink
text 350 149.3 "Execution" center bold size=7.2
text 350 140.7 "unit" center bold size=7.2
arrow 192 147.6 238 147.6 navy
arrow 261 147.6 307 147.6 navy
text 250 171 "buffer B1" center bold size=7
text 60 57 "(c)" center bold size=7.4
text 164 95 "Clock cycle" right italic size=7
text 195 95 "1" center size=7
text 245 95 "2" center size=7
text 295 95 "3" center size=7
text 345 95 "4" center size=7
line 170 27.6 170 91.6 cons
line 220 27.6 220 91.6 cons
line 270 27.6 270 91.6 cons
line 320 27.6 320 91.6 cons
line 370 27.6 370 91.6 cons
text 164 77 "I1" right bold size=7.4
poly 170 69.6 220 69.6 220 89.6 170 89.6 thin fill=blue
text 195 76.9 "F1" center bold size=7.4
poly 220 69.6 270 69.6 270 89.6 220 89.6 thin fill=pink
text 245 76.9 "E1" center bold size=7.4
text 164 57 "I2" right bold size=7.4
poly 220 49.6 270 49.6 270 69.6 220 69.6 thin fill=blue
text 245 56.9 "F2" center bold size=7.4
poly 270 49.6 320 49.6 320 69.6 270 69.6 thin fill=pink
text 295 56.9 "E2" center bold size=7.4
text 164 37 "I3" right bold size=7.4
poly 270 29.6 320 29.6 320 49.6 270 49.6 thin fill=blue
text 295 36.9 "F3" center bold size=7.4
poly 320 29.6 370 29.6 370 49.6 320 49.6 thin fill=pink
text 345 36.9 "E3" center bold size=7.4
text 270 7 "I1, I2, I3: instructions" center italic size=6.6
:::

- **Sequential execution (a):** the program is F_{1}, E_{1}, F_{2}, E_{2}, F_{3}, E_{3}, ...
- **Hardware (b):** two separate units, one for fetching and one for executing. The fetched instruction is put into an intermediate storage buffer **B1**. The execution unit takes it from there while the fetch unit fetches the next instruction. The result is put into its destination by the execution unit.
- **Pipelined execution (c):** in clock cycle 1 the fetch unit fetches I_{1} (step F_{1}) and stores it in B1 at the end of the cycle. In cycle 2 the fetch unit fetches I_{2} (F_{2}), and at the same time the execution unit performs I_{1} (E_{1}). By the end of cycle 2 the execution of I_{1} is completed and I_{2} is in B1. In cycle 3, E_{2} is performed and I_{3} is fetched, and so on.

Both units are kept busy all the time. If the pattern can be kept up for a long time, the completion rate of instructions is **twice** that of sequential execution.

## 5.5.2 Four-stage pipeline

The processing of an instruction can be divided into more than two steps. A pipelined processor may process each instruction in **four steps**:

- **F (Fetch):** read the instruction from the memory.
- **D (Decode):** decode the instruction and fetch the source operands.
- **E (Execute):** perform the operation given by the instruction.
- **W (Write):** store the result in the destination location.

:::fig Instruction execution divided into four steps
type: draw
size: 460 106.4
text 114 94.4 "Clock cycle" right italic size=7
text 140 94.4 "1" center size=7
text 180 94.4 "2" center size=7
text 220 94.4 "3" center size=7
text 260 94.4 "4" center size=7
text 300 94.4 "5" center size=7
text 340 94.4 "6" center size=7
text 380 94.4 "7" center size=7
line 120 7 120 91 cons
line 160 7 160 91 cons
line 200 7 200 91 cons
line 240 7 240 91 cons
line 280 7 280 91 cons
line 320 7 320 91 cons
line 360 7 360 91 cons
line 400 7 400 91 cons
text 114 76.4 "I1" right bold size=7.4
poly 120 69 160 69 160 89 120 89 thin fill=blue
text 140 76.3 "F1" center bold size=7.4
poly 160 69 200 69 200 89 160 89 thin fill=cream
text 180 76.3 "D1" center bold size=7.4
poly 200 69 240 69 240 89 200 89 thin fill=pink
text 220 76.3 "E1" center bold size=7.4
poly 240 69 280 69 280 89 240 89 thin fill=green
text 260 76.3 "W1" center bold size=7.4
text 114 56.4 "I2" right bold size=7.4
poly 160 49 200 49 200 69 160 69 thin fill=blue
text 180 56.3 "F2" center bold size=7.4
poly 200 49 240 49 240 69 200 69 thin fill=cream
text 220 56.3 "D2" center bold size=7.4
poly 240 49 280 49 280 69 240 69 thin fill=pink
text 260 56.3 "E2" center bold size=7.4
poly 280 49 320 49 320 69 280 69 thin fill=green
text 300 56.3 "W2" center bold size=7.4
text 114 36.4 "I3" right bold size=7.4
poly 200 29 240 29 240 49 200 49 thin fill=blue
text 220 36.3 "F3" center bold size=7.4
poly 240 29 280 29 280 49 240 49 thin fill=cream
text 260 36.3 "D3" center bold size=7.4
poly 280 29 320 29 320 49 280 49 thin fill=pink
text 300 36.3 "E3" center bold size=7.4
poly 320 29 360 29 360 49 320 49 thin fill=green
text 340 36.3 "W3" center bold size=7.4
text 114 16.4 "I4" right bold size=7.4
poly 240 9 280 9 280 29 240 29 thin fill=blue
text 260 16.3 "F4" center bold size=7.4
poly 280 9 320 9 320 29 280 29 thin fill=cream
text 300 16.3 "D4" center bold size=7.4
poly 320 9 360 9 360 29 320 29 thin fill=pink
text 340 16.3 "E4" center bold size=7.4
poly 360 9 400 9 400 29 360 29 thin fill=green
text 380 16.3 "W4" center bold size=7.4
:::

Four instructions are in progress at any given time. So **four separate hardware units** are needed, and they must be able to do their tasks at the same time without disturbing one another.

:::fig Hardware organization of the four-stage pipeline
type: draw
size: 460 81
poly 28 23.6 96 23.6 96 63.6 28 63.6 thin fill=blue
text 62 45.4 "Fetch" center bold size=7
text 62 36.8 "instruction" center bold size=7
poly 138 23.6 206 23.6 206 63.6 138 63.6 thin fill=cream
text 172 45.4 "Decode and" center bold size=7
text 172 36.8 "fetch operands" center bold size=7
poly 248 23.6 316 23.6 316 63.6 248 63.6 thin fill=pink
text 282 45.4 "Execute" center bold size=7
text 282 36.8 "operation" center bold size=7
poly 358 23.6 426 23.6 426 63.6 358 63.6 thin fill=green
text 392 45.4 "Write" center bold size=7
text 392 36.8 "results" center bold size=7
poly 110 23.6 124 23.6 124 63.6 110 63.6 thin fill=grey
text 117 69 "B1" center bold size=7.4
arrow 96 43.6 109 43.6 navy
arrow 124 43.6 137 43.6 navy
poly 220 23.6 234 23.6 234 63.6 220 63.6 thin fill=grey
text 227 69 "B2" center bold size=7.4
arrow 206 43.6 219 43.6 navy
arrow 234 43.6 247 43.6 navy
poly 330 23.6 344 23.6 344 63.6 330 63.6 thin fill=grey
text 337 69 "B3" center bold size=7.4
arrow 316 43.6 329 43.6 navy
arrow 344 43.6 357 43.6 navy
text 227 7 "interstage buffers B1, B2 and B3" center italic size=6.8
:::

Information is passed from one unit to the next through a **storage buffer**. As an instruction moves through the pipeline, all the information needed by the following stages must be passed along. For example, during **clock cycle 4**:

- **Buffer B1** holds instruction **I_{3}**, which was fetched in cycle 3 and is being decoded.
- **Buffer B2** holds the **source operands for I_{2}** and the specification of the operation to be performed. They were produced by the decoding hardware in cycle 3. It also holds the information needed for the write step of I_{2} (step W_{2}), such as the destination. This is not needed by stage E, but it must be passed on to stage W.
- **Buffer B3** holds the **results** produced by the execution unit and the **destination** information for instruction **I_{1}**.

**Number of cycles.** With k stages the first instruction needs k cycles. After that one instruction is completed in every cycle. For n instructions:

**Cycles with the pipeline = k + (n − 1)**

**Cycles without the pipeline = n × k**

**Speed-up = n × k / (k + n − 1)**, which comes close to k for a large n.

:::note Example 9 (speed-up)
Find the number of cycles and the speed-up of a four-stage pipeline for (a) 4 instructions and (b) 100 instructions.
(a) Without: 4 × 4 = 16. With: 4 + 3 = 7. Speed-up = 16/7 = **2.29**.
(b) Without: 100 × 4 = 400. With: 4 + 99 = 103. Speed-up = 400/103 = **3.88**.
:::

# 5.6 Role of Cache Memory

Each stage in a pipeline is expected to complete its operation in **one clock cycle**. So the clock period should be long enough to complete the task of the **slowest stage**. A unit that finishes its task early is idle for the rest of the clock period. Pipelining is therefore most effective if the tasks of all the stages need **about the same time**.

This is important for the **fetch step**. The clock period should be equal to or greater than the time needed for a fetch. But the access time of the **main memory** may be **ten times** the time needed for basic operations inside the processor, such as adding two numbers. If each instruction fetch needed an access to the main memory, pipelining would be of little value.

The use of **cache memories** solves the memory access problem. When a cache is on the **same chip** as the processor, the access time to the cache is usually the same as the time needed for other basic operations inside the processor. So instruction fetching and processing can be divided into steps that are about equal in duration. Each step is done by one pipeline stage, and the clock period is chosen for the longest one.

:::note Example 10 (choosing the clock)
The stages F, D, E, W need 2 ns, 3 ns, 2.5 ns and 2 ns. (a) Find the clock period. (b) Compare the time for 1000 instructions with and without the pipeline. (c) What happens if each fetch goes to the main memory and takes 20 ns?
(a) The slowest stage decides: P = **3 ns**.
(b) Without: 1000 × (2 + 3 + 2.5 + 2) = 9500 ns. With: (4 + 999) × 3 = 3009 ns. Speed-up = 9500/3009 = **3.16**. It is less than 4, because the stages are not equal.
(c) P would have to be 20 ns. Without the pipeline one instruction needs 20 + 3 + 2.5 + 2 = 27.5 ns. The gain is only 27.5/20 = **1.4 times**.
:::

# 5.7 Pipeline Performance

The pipelined processor completes the processing of **one instruction in each clock cycle**, so the rate of instruction processing is four times that of sequential operation in the four-stage case. **The potential increase in performance is proportional to the number of pipeline stages.** This would be reached only if the pipelined operation could go on without interruption through the whole program. Unfortunately, this is not the case.

For many reasons, one of the stages may not be able to complete its task for an instruction in the time allotted. The pipeline is then said to be **stalled**. Any condition that causes the pipeline to stall is called a **hazard**.

:::fig The three kinds of hazard
type: cards
cols: 3
Data hazard | An operand is not ready when it is needed | pink
Instruction hazard | The next instruction is not available: cache miss or branch | cream
Structural hazard | Two instructions need the same hardware at the same time | blue
:::

## 5.7.1 Data hazard

A **data hazard** is any condition in which either the **source or the destination operands** of an instruction are not available at the time expected in the pipeline. As a result some operation has to be delayed, and the pipeline stalls.

Stage E is responsible for arithmetic and logic operations, and one clock cycle is given for this task. This is enough for most operations, but some, such as **divide**, may need more time. In the figure the operation of I_{2} needs **three cycles**, from cycle 4 to cycle 6.

:::fig Effect of an execution operation that takes more than one clock cycle
type: draw
size: 460 121.4
text 74 109.4 "Clock cycle" right italic size=7
text 98 109.4 "1" center size=7
text 134 109.4 "2" center size=7
text 170 109.4 "3" center size=7
text 206 109.4 "4" center size=7
text 242 109.4 "5" center size=7
text 278 109.4 "6" center size=7
text 314 109.4 "7" center size=7
text 350 109.4 "8" center size=7
text 386 109.4 "9" center size=7
text 422 109.4 "10" center size=7
line 80 7 80 106 cons
line 116 7 116 106 cons
line 152 7 152 106 cons
line 188 7 188 106 cons
line 224 7 224 106 cons
line 260 7 260 106 cons
line 296 7 296 106 cons
line 332 7 332 106 cons
line 368 7 368 106 cons
line 404 7 404 106 cons
line 440 7 440 106 cons
text 74 91.9 "I1" right bold size=7.4
poly 80 85 116 85 116 104 80 104 thin fill=blue
text 98 91.8 "F1" center bold size=7.4
poly 116 85 152 85 152 104 116 104 thin fill=cream
text 134 91.8 "D1" center bold size=7.4
poly 152 85 188 85 188 104 152 104 thin fill=pink
text 170 91.8 "E1" center bold size=7.4
poly 188 85 224 85 224 104 188 104 thin fill=green
text 206 91.8 "W1" center bold size=7.4
text 74 72.9 "I2" right bold size=7.4
poly 116 66 152 66 152 85 116 85 thin fill=blue
text 134 72.8 "F2" center bold size=7.4
poly 152 66 188 66 188 85 152 85 thin fill=cream
text 170 72.8 "D2" center bold size=7.4
poly 188 66 296 66 296 85 188 85 thin fill=pink
text 242 72.8 "E2" center bold size=7.4
poly 296 66 332 66 332 85 296 85 thin fill=green
text 314 72.8 "W2" center bold size=7.4
text 74 53.9 "I3" right bold size=7.4
poly 152 47 188 47 188 66 152 66 thin fill=blue
text 170 53.8 "F3" center bold size=7.4
poly 188 47 224 47 224 66 188 66 thin fill=cream
text 206 53.8 "D3" center bold size=7.4
poly 296 47 332 47 332 66 296 66 thin fill=pink
text 314 53.8 "E3" center bold size=7.4
poly 332 47 368 47 368 66 332 66 thin fill=green
text 350 53.8 "W3" center bold size=7.4
text 74 34.9 "I4" right bold size=7.4
poly 188 28 224 28 224 47 188 47 thin fill=blue
text 206 34.8 "F4" center bold size=7.4
poly 296 28 332 28 332 47 296 47 thin fill=cream
text 314 34.8 "D4" center bold size=7.4
poly 332 28 368 28 368 47 332 47 thin fill=pink
text 350 34.8 "E4" center bold size=7.4
poly 368 28 404 28 404 47 368 47 thin fill=green
text 386 34.8 "W4" center bold size=7.4
text 74 15.9 "I5" right bold size=7.4
poly 296 9 332 9 332 28 296 28 thin fill=blue
text 314 15.8 "F5" center bold size=7.4
poly 332 9 368 9 368 28 332 28 thin fill=cream
text 350 15.8 "D5" center bold size=7.4
poly 368 9 404 9 404 28 368 28 thin fill=pink
text 386 15.8 "E5" center bold size=7.4
poly 404 9 440 9 440 28 404 28 thin fill=green
text 422 15.8 "W5" center bold size=7.4
:::

- In cycles 5 and 6 the Write stage must be told to do nothing, because it has no data to work with.
- The information in buffer B2 must remain intact until stage E has completed its operation. So stage D, and in turn stage F, cannot accept new instructions, because the information in B1 cannot be overwritten.
- So the steps **D_{4} and F_{5} are postponed** until cycle 7.

The pipeline is **stalled for two clock cycles**. Normal operation resumes in cycle 7.

A data hazard also occurs if an instruction needs the **result of the previous instruction**, which has not been written yet. For example, in `Multiply R1, R2, R5` followed by `Add R3, R5, R6`, the Add needs the new value of R5.

## 5.7.2 Instruction (control) hazard

The pipeline may also be stalled because of a **delay in the availability of an instruction**. For example, a **miss in the cache** may require the instruction to be fetched from the main memory. Such hazards are called **control hazards** or **instruction hazards**. **Branch instructions** cause them too: the instructions that were fetched after the branch must be thrown away if the branch is taken.

In the figure, the fetch of I_{2} causes a cache miss and takes **four cycles** (cycles 2 to 5).

:::fig Pipeline stall caused by a cache miss in F2
type: draw
size: 460 86.4
text 84 74.4 "Clock cycle" right italic size=7
text 109 74.4 "1" center size=7
text 147 74.4 "2" center size=7
text 185 74.4 "3" center size=7
text 223 74.4 "4" center size=7
text 261 74.4 "5" center size=7
text 299 74.4 "6" center size=7
text 337 74.4 "7" center size=7
text 375 74.4 "8" center size=7
text 413 74.4 "9" center size=7
line 90 7 90 71 cons
line 128 7 128 71 cons
line 166 7 166 71 cons
line 204 7 204 71 cons
line 242 7 242 71 cons
line 280 7 280 71 cons
line 318 7 318 71 cons
line 356 7 356 71 cons
line 394 7 394 71 cons
line 432 7 432 71 cons
text 84 56.4 "I1" right bold size=7.4
poly 90 49 128 49 128 69 90 69 thin fill=blue
text 109 56.3 "F1" center bold size=7.4
poly 128 49 166 49 166 69 128 69 thin fill=cream
text 147 56.3 "D1" center bold size=7.4
poly 166 49 204 49 204 69 166 69 thin fill=pink
text 185 56.3 "E1" center bold size=7.4
poly 204 49 242 49 242 69 204 69 thin fill=green
text 223 56.3 "W1" center bold size=7.4
text 84 36.4 "I2" right bold size=7.4
poly 128 29 280 29 280 49 128 49 thin fill=blue
text 204 36.3 "F2" center bold size=7.4
poly 280 29 318 29 318 49 280 49 thin fill=cream
text 299 36.3 "D2" center bold size=7.4
poly 318 29 356 29 356 49 318 49 thin fill=pink
text 337 36.3 "E2" center bold size=7.4
poly 356 29 394 29 394 49 356 49 thin fill=green
text 375 36.3 "W2" center bold size=7.4
text 84 16.4 "I3" right bold size=7.4
poly 280 9 318 9 318 29 280 29 thin fill=blue
text 299 16.3 "F3" center bold size=7.4
poly 318 9 356 9 356 29 318 29 thin fill=cream
text 337 16.3 "D3" center bold size=7.4
poly 356 9 394 9 394 29 356 29 thin fill=pink
text 375 16.3 "E3" center bold size=7.4
poly 394 9 432 9 432 29 394 29 thin fill=green
text 413 16.3 "W3" center bold size=7.4
:::

The table shows the same events by pipeline stage. The Decode unit is **idle** in cycles 3 to 5, the Execute unit in cycles 4 to 6 and the Write unit in cycles 5 to 7. Such idle periods are called **stalls** or **bubbles**. Once created in one of the stages, a bubble moves downstream until it reaches the last unit.

| Stage | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| **F** | F_{1} | F_{2} | F_{2} | F_{2} | F_{2} | F_{3} | | | |
| **D** | | D_{1} | idle | idle | idle | D_{2} | D_{3} | | |
| **E** | | | E_{1} | idle | idle | idle | E_{2} | E_{3} | |
| **W** | | | | W_{1} | idle | idle | idle | W_{2} | W_{3} |

## 5.7.3 Structural hazard

A **structural hazard** occurs when **two instructions need the use of the same hardware resource at the same time**. The most common case is the **access to memory**: one instruction may need the memory in the Execute or Write stage while another instruction is being fetched. If instructions and data are in the same cache unit, only one can proceed and the other is delayed. Many processors use **separate instruction and data caches** to avoid this delay.

**Example:** the instruction `Load X(R1), R2`. The memory address X + [R1] is calculated in step E_{2} in cycle 4. The memory access (M_{2}) takes place in cycle 5. The operand is written into R2 in cycle 6 (step W_{2}). So the execution of this instruction takes **two cycles** (4 and 5). It causes the pipeline to stall for one cycle, because both I_{2} and I_{3} need access to the **register file in cycle 6**.

:::fig Effect of a Load instruction on the pipeline timing
type: draw
size: 460 121.4
text 94 109.4 "Clock cycle" right italic size=7
text 119 109.4 "1" center size=7
text 157 109.4 "2" center size=7
text 195 109.4 "3" center size=7
text 233 109.4 "4" center size=7
text 271 109.4 "5" center size=7
text 309 109.4 "6" center size=7
text 347 109.4 "7" center size=7
text 385 109.4 "8" center size=7
text 423 109.4 "9" center size=7
line 100 7 100 106 cons
line 138 7 138 106 cons
line 176 7 176 106 cons
line 214 7 214 106 cons
line 252 7 252 106 cons
line 290 7 290 106 cons
line 328 7 328 106 cons
line 366 7 366 106 cons
line 404 7 404 106 cons
line 442 7 442 106 cons
text 94 91.9 "I1" right bold size=7.4
poly 100 85 138 85 138 104 100 104 thin fill=blue
text 119 91.8 "F1" center bold size=7.4
poly 138 85 176 85 176 104 138 104 thin fill=cream
text 157 91.8 "D1" center bold size=7.4
poly 176 85 214 85 214 104 176 104 thin fill=pink
text 195 91.8 "E1" center bold size=7.4
poly 214 85 252 85 252 104 214 104 thin fill=green
text 233 91.8 "W1" center bold size=7.4
text 94 72.9 "I2 (Load)" right bold size=7.4
poly 138 66 176 66 176 85 138 85 thin fill=blue
text 157 72.8 "F2" center bold size=7.4
poly 176 66 214 66 214 85 176 85 thin fill=cream
text 195 72.8 "D2" center bold size=7.4
poly 214 66 252 66 252 85 214 85 thin fill=pink
text 233 72.8 "E2" center bold size=7.4
poly 252 66 290 66 290 85 252 85 thin fill=lav
text 271 72.8 "M2" center bold size=7.4
poly 290 66 328 66 328 85 290 85 thin fill=green
text 309 72.8 "W2" center bold size=7.4
text 94 53.9 "I3" right bold size=7.4
poly 176 47 214 47 214 66 176 66 thin fill=blue
text 195 53.8 "F3" center bold size=7.4
poly 214 47 252 47 252 66 214 66 thin fill=cream
text 233 53.8 "D3" center bold size=7.4
poly 252 47 290 47 290 66 252 66 thin fill=pink
text 271 53.8 "E3" center bold size=7.4
poly 328 47 366 47 366 66 328 66 thin fill=green
text 347 53.8 "W3" center bold size=7.4
text 94 34.9 "I4" right bold size=7.4
poly 214 28 252 28 252 47 214 47 thin fill=blue
text 233 34.8 "F4" center bold size=7.4
poly 252 28 290 28 290 47 252 47 thin fill=cream
text 271 34.8 "D4" center bold size=7.4
poly 328 28 366 28 366 47 328 47 thin fill=pink
text 347 34.8 "E4" center bold size=7.4
poly 366 28 404 28 404 47 366 47 thin fill=green
text 385 34.8 "W4" center bold size=7.4
text 94 15.9 "I5" right bold size=7.4
poly 252 9 290 9 290 28 252 28 thin fill=blue
text 271 15.8 "F5" center bold size=7.4
poly 328 9 366 9 366 28 328 28 thin fill=cream
text 347 15.8 "D5" center bold size=7.4
poly 366 9 404 9 404 28 366 28 thin fill=pink
text 385 15.8 "E5" center bold size=7.4
poly 404 9 442 9 442 28 404 28 thin fill=green
text 423 15.8 "W5" center bold size=7.4
:::

Even though the instructions and their data are all available, the pipeline is stalled, because one hardware resource, the register file, cannot handle two operations at once. If the register file had **two input ports**, so that two write operations could be done at the same time, the pipeline would not be stalled.

In general, structural hazards are avoided by **providing sufficient hardware resources** on the processor chip.

| Hazard | Cause | Examples | Help |
|---|---|---|---|
| **Data** | An operand is not ready | Result of the previous instruction needed, long operation (divide) | Forwarding of results, order of instructions chosen by the compiler |
| **Instruction (control)** | The next instruction is not available | Cache miss, branch | Good cache, instruction queue, branch prediction |
| **Structural** | Two instructions need the same unit | One memory for instructions and data, one register write port | More hardware, separate caches |

## 5.7.4 Points to remember about performance

- Pipelining does **not** make **individual instructions** faster. It increases the **throughput**: the rate at which instructions are completed.
- Any time one of the stages cannot complete its operation in one clock cycle, the pipeline **stalls** and the performance goes down. So the goal is to **identify all hazards** and find ways to reduce their effect.
- Every pipeline stall reduces the instruction completion rate, which ideally is one per cycle.

With the basic performance equation **T = (N × S)/R**, an ideal pipeline gives an effective value of **S = 1**. Stalls add to it:

**S = 1 + (average number of stall cycles per instruction)**

:::note Example 11 (effect of stalls)
A pipelined processor works at 1 GHz. In a program, 5% of the instruction fetches miss the cache, and each miss stalls the pipeline for 10 cycles. The program executes 5 × 10^{8} instructions. Find S, the execution time and the rate of completing instructions.
S = 1 + 0.05 × 10 = **1.5** cycles.
T = 5 × 10^{8} × 1.5/10^{9} = **0.75 s**. Without misses it would be 0.5 s.
Rate = 10^{9}/1.5 = 667 million instructions per second, in place of 1000 million.
:::

:::note Example 12 (counting cycles with a stall)
Five instructions run in the four-stage pipeline. How many cycles are needed (a) with no stall, (b) if I_{2} needs three cycles in stage E, (c) if instead the fetch of I_{2} takes four cycles?
(a) 4 + (5 − 1) = **8 cycles**.
(b) Two extra cycles: 8 + 2 = **10 cycles**.
(c) Three extra cycles: 8 + 3 = **11 cycles**.
:::

:::note Common mistakes in this module
- Only one register can drive the single bus in one step, so never write two "out" signals in the same step.
- Write WMFC in the step in which the processor has to wait, and use MDR_{out} only in the next step.
- In the three-bus datapath the signals say which bus is used: R4_{outA}, R5_{outB}. Y and Z do not exist there.
- In the logic for a control signal, a step that is the same for all instructions, such as T_{1}, needs no instruction name.
- A pipeline does not make one instruction faster. It increases the number of instructions finished in a second.
- The clock period of a pipeline must fit the **slowest** stage.
:::

# 5.8 Practice (with answers)

:::panel
1. **Why is the register Y needed in the single-bus datapath?** Only one operand can be on the bus in one cycle, so the other one must be held in Y.
2. **Why can the ALU result not go directly to a register?** The bus is in use for one operand. The result waits in Z and uses the bus in the next step.
3. **Which signals increase the PC?** PC_{out}, Select4, Add, Z_{in} and then Z_{out}, PC_{in}.
4. **Write the execution steps for `Subtract R1, R2` (R2 ← [R2] − [R1]).** R2_{out}, Y_{in}; R1_{out}, SelectY, Subtract, Z_{in}; Z_{out}, R2_{in}, End.
5. **A branch at address 2000 must go to What is the offset?** 2048 − 2004 = 44.
6. **What does WMFC do?** The processor waits in this step until the memory sends MFC.
7. **How many cycles do 20 instructions need in an ideal five-stage pipeline?** 5 + 19 = 24, in place of 100.
8. **In a four-stage pipeline, in which cycle is the result of I_{6} written if there is no stall?** 6 + 3 = cycle 9.
9. **Stage times are 4, 5, 4 and 3 ns. What is the smallest clock period?** 5 ns.
10. **20% of the instructions cause a stall of 2 cycles. What is S?** 1 + 0.2 × 2 = 1.4.
11. **Which registers are not needed in the three-bus datapath?** Y and Z.
12. **Write the execution step of `Subtract R1, R2, R3` (R3 ← [R1] − [R2]) with three buses.** R1_{outA}, R2_{outB}, SelectA, Subtract, R3_{in}, End.
13. **What stops the step counter while the processor waits for the memory?** Run = 0, which is caused by WMFC.
:::

# Quick Revision

:::panel
- Fetch: IR ← [[PC]]; PC ← [PC] + 4. Then execute.
- Single bus: one register drives the bus (R_{out}), any may load from it (R_{in}).
- Y holds the first operand, Z holds the ALU result, MUX selects Y or 4.
- Register bit: multiplexer at the input, tri-state gate at the output.
- Memory read: MAR_{in}, Read; MDR_{inE}, WMFC; MDR_{out}.
- Memory write: MAR_{in}; MDR_{in}, Write; MDR_{outE}, WMFC.
- `Add (R3), R1` has 7 steps: 3 for the fetch, 4 for the execution.
- Branch target = updated PC + offset X.
- Pipeline stages: F, D, E, W with buffers B1, B2, B3.
- Cycles = k + n − 1. The speed-up comes close to k.
- The clock period follows the slowest stage; a cache makes the fetch short.
- Hazards: data, instruction (control), structural. Each causes stalls (bubbles).
- Three buses: A and B bring the operands, C takes the result. R = A and R = B pass an operand.
- Hardwired control: step counter, step decoder, instruction decoder, encoder.
- Z_{in} = T_{1} + T_{6} · Add + T_{4} · Branch + …. End resets the counter; Run = 0 stops it.
:::

# 5.9 Important Exam Questions

:::panel
1. Draw the single-bus organization of the datapath and explain the function of each part.
2. Explain register transfers with input and output gating. Draw the gating for one bit of a register.
3. Explain how an arithmetic operation is performed. Write the control sequence for R3 ← [R1] + [R2].
4. Explain fetching a word from memory with the timing diagram for Move (R1), R2.
5. Explain how a word is stored in memory, with the control signals.
6. Write and explain the control sequence for the execution of Add (R3), R1.
7. Write the control sequences for an unconditional and a conditional branch.
8. What is pipelining? Explain the two-stage pipeline with the hardware organization.
9. Explain the four-stage pipeline. What do the buffers hold in clock cycle 4?
10. Explain the role of cache memory in pipelining.
11. Define a hazard. Explain data, instruction and structural hazards with diagrams.
12. Explain pipeline performance. Derive the speed-up of a k-stage pipeline.
13. Explain the three-bus organization of the datapath, with the control sequence for Add R4, R5, R6.
14. Explain hardwired control with the block diagram of the control unit.
15. Show how the control signals Z_{in} and End are generated in a hardwired control unit.
16. Draw the block diagram of a complete processor and explain it.
:::
