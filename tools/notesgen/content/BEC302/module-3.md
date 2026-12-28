---
code: BEC302
subject: Digital System Design using Verilog
scheme: VTU 2022 Scheme
module: 3
title: Flip-Flops and their Applications
syllabus: Flip-flops and its applications - the master-slave flip-flops (pulse-triggered flip-flops), SR flip-flops, JK flip-flops, characteristic equations, registers, binary ripple counters, synchronous binary counters, counters based on shift registers, design of synchronous mod-n counter using clocked T, JK, D and SR flip-flops.
---

# 3.1 Latches and Flip-Flops

A **sequential circuit** needs memory. The basic memory element stores **one bit** and has two stable states, Q = 0 and Q = 1. It has two outputs, **Q** and its complement **Q′**.

| Latch | Flip-flop |
|---|---|
| Level-sensitive: the output follows the inputs **as long as the enable is 1** (transparent) | The output changes only at **one moment of the clock pulse** |
| Simple, few gates | Made of two latches or of an edge-triggered circuit |
| Used for temporary storage | Used in registers and counters |

:::fig SR latch with NOR gates and with NAND gates
type: draw
size: 460 95.6
poly 90 89.6 92.4 89.5 94.8 89.4 97.2 89 99.6 88.4 102 87.6 104.4 86.5 106.8 85.2 109.2 83.6 111.6 81.8 114 79.6 114 79.6 111.6 77.4 109.2 75.6 106.8 74 104.4 72.7 102 71.6 99.6 70.8 97.2 70.2 94.8 69.8 92.4 69.7 90 69.6 92.2 72.1 93.8 74.6 94.7 77.1 95 79.6 94.7 82.1 93.8 84.6 92.2 87.1 fill=blue
line 90 84.6 93.8 84.6 navy
line 90 74.6 93.8 74.6 navy
circle 116.3 79.6 2.3 thin fill=white
poly 90 45.6 92.4 45.5 94.8 45.4 97.2 45 99.6 44.4 102 43.6 104.4 42.5 106.8 41.2 109.2 39.6 111.6 37.8 114 35.6 114 35.6 111.6 33.4 109.2 31.6 106.8 30 104.4 28.7 102 27.6 99.6 26.8 97.2 26.2 94.8 25.8 92.4 25.7 90 25.6 92.2 28.1 93.8 30.6 94.7 33.1 95 35.6 94.7 38.1 93.8 40.6 92.2 43.1 fill=blue
line 90 40.6 93.8 40.6 navy
line 90 30.6 93.8 30.6 navy
circle 116.3 35.6 2.3 thin fill=white
line 64 84.6 90 84.6 navy
line 64 30.6 90 30.6 navy
text 61 82 "R" right bold size=7.4
text 61 28 "S" right bold size=7.4
line 118.6 79.6 146.6 79.6 navy
line 118.6 35.6 146.6 35.6 navy
dot 128.6 79.6
dot 128.6 35.6
text 149.6 77 "Q" left bold size=7.4
text 149.6 33 "Q′" left bold size=7.4
pline 128.6 79.6 128.6 63.6 78.0 52.6 78.0 40.6 90.0 40.6 navy
pline 128.6 35.6 128.6 51.6 78.0 62.6 78.0 74.6 90.0 74.6 navy
poly 310 69.6 324 69.6 325.7 69.8 327.4 70.2 329 70.9 330.4 71.9 331.7 73.2 332.7 74.6 333.4 76.2 333.8 77.9 334 79.6 333.8 81.3 333.4 83 332.7 84.6 331.7 86 330.4 87.3 329 88.3 327.4 89 325.7 89.4 324 89.6 310 89.6 fill=blue
circle 336.3 79.6 2.3 thin fill=white
poly 310 25.6 324 25.6 325.7 25.8 327.4 26.2 329 26.9 330.4 27.9 331.7 29.2 332.7 30.6 333.4 32.2 333.8 33.9 334 35.6 333.8 37.3 333.4 39 332.7 40.6 331.7 42 330.4 43.3 329 44.3 327.4 45 325.7 45.4 324 45.6 310 45.6 fill=blue
circle 336.3 35.6 2.3 thin fill=white
line 284 84.6 310 84.6 navy
line 284 30.6 310 30.6 navy
text 281 82 "S" right bold size=7.4
text 281 28 "R" right bold size=7.4
line 338.6 79.6 366.6 79.6 navy
line 338.6 35.6 366.6 35.6 navy
dot 348.6 79.6
dot 348.6 35.6
text 369.6 77 "Q" left bold size=7.4
text 369.6 33 "Q′" left bold size=7.4
pline 348.6 79.6 348.6 63.6 298.0 52.6 298.0 40.6 310.0 40.6 navy
pline 348.6 35.6 348.6 51.6 298.0 62.6 298.0 74.6 310.0 74.6 navy
text 104 7 "(a) NOR latch (inputs normally 0)" center bold size=7.2
text 324 7 "(b) NAND latch (inputs normally 1)" center bold size=7.2
:::

The **SR latch with NOR gates** has the inputs S (set) and R (reset). S = 1, R = 0 makes Q = 1. S = 0, R = 1 makes Q = 0. S = R = 0 keeps the old state. S = R = 1 makes both outputs 0 and is **not allowed**. A **gated latch** has two more gates and a control input C (enable): the latch can change only when C = 1.

**The problem of transparency.** In a chain of gated latches a change at the input can run through **all** latches during one clock pulse. In a register or counter each stage must change only once in a pulse. This is the reason for master-slave and edge-triggered flip-flops.

# 3.2 Master-Slave (Pulse-Triggered) Flip-Flops

A **master-slave flip-flop** consists of **two gated latches in series**. The first is the **master**, the second is the **slave**. The clock goes directly to the master and **inverted** to the slave. So only one of the two is open at any time.

## 3.2.1 Master-slave SR flip-flop

:::fig Master-slave SR flip-flop made with two gated SR latches
type: draw
size: 460 94.5
text 81.0 73.4 "S" right bold size=7.4
line 84.0 76 160.0 76 navy
text 81.0 48.4 "R" right bold size=7.4
line 84.0 51 160.0 51 navy
poly 160.0 38.5 220.0 38.5 220.0 88.5 160.0 88.5 thin fill=blue
text 190.0 61 "master" center bold size=7
line 160.0 76 160.0 76 navy
text 163.0 73.4 "S" left size=6.6
line 160.0 63.5 160.0 63.5 navy
text 163.0 60.9 "C" left size=6.6
line 160.0 51 160.0 51 navy
text 163.0 48.4 "R" left size=6.6
line 220.0 76 220.0 76 navy
text 217.0 73.4 "Q" right size=6.6
line 220.0 51 220.0 51 navy
text 217.0 48.4 "Q′" right size=6.6
line 220.0 76 280.0 76 navy
line 220.0 51 280.0 51 navy
text 250.0 78.4 "QM" center bold size=6.8
text 250.0 41.4 "QM′" center bold size=6.8
poly 280.0 38.5 340.0 38.5 340.0 88.5 280.0 88.5 thin fill=cream
text 310.0 61 "slave" center bold size=7
line 280.0 76 280.0 76 navy
text 283.0 73.4 "S" left size=6.6
line 280.0 63.5 280.0 63.5 navy
text 283.0 60.9 "C" left size=6.6
line 280.0 51 280.0 51 navy
text 283.0 48.4 "R" left size=6.6
line 340.0 76 340.0 76 navy
text 337.0 73.4 "Q" right size=6.6
line 340.0 51 340.0 51 navy
text 337.0 48.4 "Q′" right size=6.6
line 340.0 76 392.0 76 navy
text 396.0 73.4 "Q" left bold size=7.6
line 340.0 51 392.0 51 navy
text 396.0 48.4 "Q′" left bold size=7.6
text 59.0 10.4 "Clock C" right bold size=7.2
line 62.0 13 224.0 13 navy
dot 154.0 13
pline 154.0 13 154.0 63.5 160.0 63.5 navy
poly 224.0 7 237.0 13 224.0 19 fill=blue
circle 239.3 13 2.3 thin fill=white
pline 241.6 13 264.0 13 264.0 63.5 280.0 63.5 navy
:::

**Working**

1. **C = 1:** the master is enabled and takes the values of S and R. The slave is disabled (its clock is 0), so Q does not change.
2. **C goes from 1 to 0:** the master is disabled and keeps its state. The slave is enabled and copies the state of the master to Q.
3. **C = 0:** the master is closed, so changes of S and R have no effect.

The new state appears at the output **at the end of the clock pulse** (negative edge). Because the state depends on the inputs during the whole pulse, it is called a **pulse-triggered** flip-flop. In the symbol this is shown by the **postponed-output sign ¬** at Q and Q′.

| S | R | C | Q^{+} | Action |
|---|---|---|---|---|
| 0 | 0 | pulse | Q | No change |
| 0 | 1 | pulse | 0 | Reset |
| 1 | 0 | pulse | 1 | Set |
| 1 | 1 | pulse | undefined | Not allowed |
| X | X | 0 | Q | No change |

Q is the present state and Q^{+} the next state.

:::fig Timing diagram of the master-slave SR flip-flop
type: draw
size: 460 110
line 90 7 90 104 cons
line 143.3 7 143.3 104 cons
line 196.7 7 196.7 104 cons
line 250 7 250 104 cons
line 303.3 7 303.3 104 cons
line 356.7 7 356.7 104 cons
line 410 7 410 104 cons
pline 90.0 90 103.3 90 103.3 90 116.7 90 116.7 101 130.0 101 130.0 101 143.3 101 143.3 90 156.7 90 156.7 90 170.0 90 170.0 101 183.3 101 183.3 101 196.7 101 196.7 90 210.0 90 210.0 90 223.3 90 223.3 101 236.7 101 236.7 101 250.0 101 250.0 90 263.3 90 263.3 90 276.7 90 276.7 101 290.0 101 290.0 101 303.3 101 303.3 90 316.7 90 316.7 90 330.0 90 330.0 101 343.3 101 343.3 101 356.7 101 356.7 90 370.0 90 370.0 90 383.3 90 383.3 101 396.7 101 396.7 101 410.0 101 navy
text 84 92.9 "C" right bold size=7.4
pline 90.0 81 103.3 81 103.3 81 116.7 81 116.7 81 130.0 81 130.0 81 143.3 81 143.3 70 156.7 70 156.7 70 170.0 70 170.0 70 183.3 70 183.3 70 196.7 70 196.7 70 210.0 70 210.0 70 223.3 70 223.3 70 236.7 70 236.7 70 250.0 70 250.0 70 263.3 70 263.3 70 276.7 70 276.7 70 290.0 70 290.0 70 303.3 70 303.3 81 316.7 81 316.7 81 330.0 81 330.0 81 343.3 81 343.3 81 356.7 81 356.7 70 370.0 70 370.0 70 383.3 70 383.3 70 396.7 70 396.7 70 410.0 70 blue
text 84 72.9 "S" right bold size=7.4
pline 90.0 50 103.3 50 103.3 50 116.7 50 116.7 50 130.0 50 130.0 50 143.3 50 143.3 50 156.7 50 156.7 50 170.0 50 170.0 50 183.3 50 183.3 50 196.7 50 196.7 61 210.0 61 210.0 61 223.3 61 223.3 61 236.7 61 236.7 61 250.0 61 250.0 50 263.3 50 263.3 50 276.7 50 276.7 50 290.0 50 290.0 50 303.3 50 303.3 50 316.7 50 316.7 50 330.0 50 330.0 50 343.3 50 343.3 50 356.7 50 356.7 50 370.0 50 370.0 50 383.3 50 383.3 50 396.7 50 396.7 50 410.0 50 blue
text 84 52.9 "R" right bold size=7.4
pline 90.0 30 103.3 30 103.3 30 116.7 30 116.7 41 130.0 41 130.0 41 143.3 41 143.3 41 156.7 41 156.7 41 170.0 41 170.0 41 183.3 41 183.3 41 196.7 41 196.7 41 210.0 41 210.0 41 223.3 41 223.3 30 236.7 30 236.7 30 250.0 30 250.0 30 263.3 30 263.3 30 276.7 30 276.7 30 290.0 30 290.0 30 303.3 30 303.3 30 316.7 30 316.7 30 330.0 30 330.0 41 343.3 41 343.3 41 356.7 41 356.7 41 370.0 41 370.0 41 383.3 41 383.3 41 396.7 41 396.7 41 410.0 41 gold
text 84 32.9 "QM" right bold size=7.4
pline 90.0 10 103.3 10 103.3 10 116.7 10 116.7 10 130.0 10 130.0 10 143.3 10 143.3 21 156.7 21 156.7 21 170.0 21 170.0 21 183.3 21 183.3 21 196.7 21 196.7 21 210.0 21 210.0 21 223.3 21 223.3 21 236.7 21 236.7 21 250.0 21 250.0 10 263.3 10 263.3 10 276.7 10 276.7 10 290.0 10 290.0 10 303.3 10 303.3 10 316.7 10 316.7 10 330.0 10 330.0 10 343.3 10 343.3 10 356.7 10 356.7 21 370.0 21 370.0 21 383.3 21 383.3 21 396.7 21 396.7 21 410.0 21 red
text 84 12.9 "Q" right bold size=7.4
:::

In the timing diagram Q_{M} (the master) changes while C = 1. The output Q changes only at the falling edges.

## 3.2.2 Master-slave JK flip-flop

The **JK flip-flop** removes the forbidden input combination. J works like S and K like R. When **J = K = 1** the flip-flop **toggles** (changes to the opposite state).

:::fig Master-slave JK flip-flop: the outputs are fed back to the input gates
type: draw
size: 460 123
text 39 88.4 "J" right bold size=7.4
line 42 91 72 91 navy
poly 72 76 86 76 87.7 76.2 89.4 76.6 91 77.3 92.4 78.3 93.7 79.6 94.7 81 95.4 82.6 95.8 84.3 96 86 95.8 87.7 95.4 89.4 94.7 91 93.7 92.4 92.4 93.7 91 94.7 89.4 95.4 87.7 95.8 86 96 72 96 fill=blue
text 39 53.4 "K" right bold size=7.4
line 42 56 72 56 navy
poly 72 51 86 51 87.7 51.2 89.4 51.6 91 52.3 92.4 53.3 93.7 54.6 94.7 56 95.4 57.6 95.8 59.3 96 61 95.8 62.7 95.4 64.4 94.7 66 93.7 67.4 92.4 68.7 91 69.7 89.4 70.4 87.7 70.8 86 71 72 71 fill=blue
line 96 86 140 86 navy
line 96 61 140 61 navy
text 120 88.4 "S = JQ′" center size=6
text 120 51.4 "R = KQ" center size=6
poly 140 48.5 200 48.5 200 98.5 140 98.5 thin fill=blue
text 170 71 "master" center bold size=7
line 140 86 140 86 navy
text 143 83.4 "S" left size=6.6
line 140 73.5 140 73.5 navy
text 143 70.9 "C" left size=6.6
line 140 61 140 61 navy
text 143 58.4 "R" left size=6.6
line 200 86 200 86 navy
text 197 83.4 "Q" right size=6.6
line 200 61 200 61 navy
text 197 58.4 "Q′" right size=6.6
line 200 86 260 86 navy
line 200 61 260 61 navy
text 230 88.4 "QM" center bold size=6.8
text 230 51.4 "QM′" center bold size=6.8
poly 260 48.5 320 48.5 320 98.5 260 98.5 thin fill=cream
text 290 71 "slave" center bold size=7
line 260 86 260 86 navy
text 263 83.4 "S" left size=6.6
line 260 73.5 260 73.5 navy
text 263 70.9 "C" left size=6.6
line 260 61 260 61 navy
text 263 58.4 "R" left size=6.6
line 320 86 320 86 navy
text 317 83.4 "Q" right size=6.6
line 320 61 320 61 navy
text 317 58.4 "Q′" right size=6.6
line 320 86 372 86 navy
text 376 83.4 "Q" left bold size=7.6
line 320 61 372 61 navy
text 376 58.4 "Q′" left bold size=7.6
text 39 20.4 "Clock C" right bold size=7.2
line 42 23 204 23 navy
dot 134 23
pline 134.0 23 134.0 73.5 140.0 73.5 navy
poly 204 17 217 23 204 29 fill=blue
circle 219.3 23 2.3 thin fill=white
pline 221.6 23 244.0 23 244.0 73.5 260.0 73.5 navy
dot 356 61
dot 344 86
pline 356.0 61 356.0 117 60.0 117 60.0 81 72.0 81 navy
pline 344.0 86 344.0 7 60.0 7 60.0 66 72.0 66 navy
:::

The outputs of the slave are fed back to the input gates of the master: **S = JQ′** and **R = KQ**.

- Q = 0: only J can act (S = J, R = 0). The master can only be set.
- Q = 1: only K can act (S = 0, R = K). The master can only be reset.
- So S and R are never 1 at the same time.

| J | K | C | Q^{+} | Action |
|---|---|---|---|---|
| 0 | 0 | pulse | Q | No change |
| 0 | 1 | pulse | 0 | Reset |
| 1 | 0 | pulse | 1 | Set |
| 1 | 1 | pulse | Q′ | Toggle |
| X | X | 0 | Q | No change |

**Race-around condition.** In a simple gated JK **latch** with J = K = 1 the output toggles again and again as long as C = 1, and the final state is not known. In the master-slave flip-flop the output changes only after the pulse has ended, when the master is already closed. So there is **no race-around**.

**0s and 1s catching.** While C = 1 the master can change **once**. If Q = 0 and a short unwanted pulse (glitch) appears at J during C = 1, the master is set, and it cannot be reset in the same pulse. The flip-flop has "caught" the 1. In the same way a 0 can be caught when Q = 1 and K has a glitch. Therefore **J and K must not change while C = 1**. Edge-triggered flip-flops do not have this problem.

:::note Example 1 (output of a master-slave JK flip-flop)
Q = 0 at the beginning. During five clock pulses JK = 11, 11, 10, 01, 00. Find Q after each pulse.
Pulse 1: toggle, Q = **1**. Pulse 2: toggle, Q = **0**. Pulse 3: set, Q = **1**. Pulse 4: reset, Q = **0**. Pulse 5: no change, Q = **0**.
:::

## 3.2.3 D and T flip-flops

- **D (data) flip-flop:** Q^{+} = D. It is an SR flip-flop with S = D and R = D′, or a JK flip-flop with J = D and K = D′.
- **T (toggle) flip-flop:** T = 0: no change; T = 1: toggle. It is a JK flip-flop with J = K = T.

:::fig Graphic symbols of latches and flip-flops
type: draw
size: 460 73.6
poly 40 23.6 80 23.6 80 67.6 40 67.6 thin fill=blue
line 40 57.6 30 57.6 navy
text 43 55 "S" left size=6.6
text 27 55 "S" right bold size=7.2
line 40 33.6 30 33.6 navy
text 43 31 "R" left size=6.6
text 27 31 "R" right bold size=7.2
line 80 57.6 90 57.6 navy
text 93 55 "Q" left bold size=7.2
line 84.6 33.6 94.6 33.6 navy
circle 82.3 33.6 2.3 thin fill=white
text 97.6 31 "Q′" left bold size=7.2
text 60 7 "SR latch" center bold size=7
poly 150 23.6 190 23.6 190 67.6 150 67.6 thin fill=blue
line 150 57.6 140 57.6 navy
text 153 55 "D" left size=6.6
text 137 55 "D" right bold size=7.2
line 150 33.6 140 33.6 navy
text 153 31 "En" left size=6.6
text 137 31 "En" right bold size=7.2
line 190 57.6 200 57.6 navy
text 203 55 "Q" left bold size=7.2
line 194.6 33.6 204.6 33.6 navy
circle 192.3 33.6 2.3 thin fill=white
text 207.6 31 "Q′" left bold size=7.2
text 170 7 "D latch" center bold size=7
poly 260 23.6 300 23.6 300 67.6 260 67.6 thin fill=blue
line 260 57.6 250 57.6 navy
text 263 55 "D" left size=6.6
text 247 55 "D" right bold size=7.2
line 260 33.6 250 33.6 navy
pline 260.0 37.6 266.0 33.6 260.0 29.6 thin
text 247 31 "Clk" right bold size=7.2
line 300 57.6 310 57.6 navy
text 313 55 "Q" left bold size=7.2
line 304.6 33.6 314.6 33.6 navy
circle 302.3 33.6 2.3 thin fill=white
text 317.6 31 "Q′" left bold size=7.2
text 280 7 "D, positive edge" center bold size=7
poly 370 23.6 410 23.6 410 67.6 370 67.6 thin fill=blue
line 370 57.6 360 57.6 navy
text 373 55 "D" left size=6.6
text 357 55 "D" right bold size=7.2
line 365.4 33.6 355.4 33.6 navy
circle 367.7 33.6 2.3 thin fill=white
pline 370.0 37.6 376.0 33.6 370.0 29.6 thin
text 352.4 31 "Clk" right bold size=7.2
line 410 57.6 420 57.6 navy
text 423 55 "Q" left bold size=7.2
line 414.6 33.6 424.6 33.6 navy
circle 412.3 33.6 2.3 thin fill=white
text 427.6 31 "Q′" left bold size=7.2
text 390 7 "D, negative edge" center bold size=7
:::

**Asynchronous inputs.** **Preset** (PR) makes Q = 1 and **clear** (CLR) makes Q = 0 at once, without the clock. They are used to bring a circuit to a known starting state. Usually they are active low.

# 3.3 Characteristic Equations

The **characteristic equation** gives the next state Q^{+} as a function of the inputs and the present state Q. It is found from the function table with a K-map.

:::fig Maps of the next state (rows: S or J, columns: R or K, Q)
type: draw
size: 460 85
poly 66 40.6 96 40.6 96 61.6 66 61.6 thin fill=white
text 89.4 50.4 "0" right size=4.4
poly 96 40.6 126 40.6 126 61.6 96 61.6 thin fill=white
text 119.4 50.4 "1" right size=4.4
text 107 47.5 "1" center bold size=8
poly 126 40.6 156 40.6 156 61.6 126 61.6 thin fill=white
text 149.4 50.4 "3" right size=4.4
poly 156 40.6 186 40.6 186 61.6 156 61.6 thin fill=white
text 179.4 50.4 "2" right size=4.4
poly 66 19.6 96 19.6 96 40.6 66 40.6 thin fill=white
text 89.4 29.4 "4" right size=4.4
text 77 26.5 "1" center bold size=8
poly 96 19.6 126 19.6 126 40.6 96 40.6 thin fill=white
text 119.4 29.4 "5" right size=4.4
text 107 26.5 "1" center bold size=8
poly 126 19.6 156 19.6 156 40.6 126 40.6 thin fill=white
text 149.4 29.4 "7" right size=4.4
text 137 26.5 "X" center bold size=8
poly 156 19.6 186 19.6 186 40.6 156 40.6 thin fill=white
text 179.4 29.4 "6" right size=4.4
text 167 26.5 "X" center bold size=8
text 81 64 "00" center size=6.6
text 111 64 "01" center size=6.6
text 141 64 "11" center size=6.6
text 171 64 "10" center size=6.6
text 62 48.5 "0" right size=6.6
text 62 27.5 "1" right size=6.6
line 66 61.6 51 76.6 thin
text 62 73 "RQ" left italic size=7.2
text 53 62 "S" right italic size=7.2
pline 183.5 33.1 183.3 34.4 182.8 35.6 182.0 36.6 181.0 37.4 179.8 37.9 178.5 38.1 73.5 38.1 72.2 37.9 71.0 37.4 70.0 36.6 69.2 35.6 68.7 34.4 68.5 33.1 68.5 27.1 68.7 25.8 69.2 24.6 70.0 23.6 71.0 22.8 72.2 22.3 73.5 22.1 178.5 22.1 179.8 22.3 181.0 22.8 182.0 23.6 182.8 24.6 183.3 25.8 183.5 27.1 183.5 33.1 red
pline 121.5 52.1 121.3 53.4 120.8 54.6 120.0 55.6 119.0 56.4 117.8 56.9 116.5 57.1 105.5 57.1 104.2 56.9 103.0 56.4 102.0 55.6 101.2 54.6 100.7 53.4 100.5 52.1 100.5 29.1 100.7 27.8 101.2 26.6 102.0 25.6 103.0 24.8 104.2 24.3 105.5 24.1 116.5 24.1 117.8 24.3 119.0 24.8 120.0 25.6 120.8 26.6 121.3 27.8 121.5 29.1 121.5 52.1 blue
text 126 7 "SR: S + R′Q" center bold size=7.2
poly 280 40.6 310 40.6 310 61.6 280 61.6 thin fill=white
text 303.4 50.4 "0" right size=4.4
poly 310 40.6 340 40.6 340 61.6 310 61.6 thin fill=white
text 333.4 50.4 "1" right size=4.4
text 321 47.5 "1" center bold size=8
poly 340 40.6 370 40.6 370 61.6 340 61.6 thin fill=white
text 363.4 50.4 "3" right size=4.4
poly 370 40.6 400 40.6 400 61.6 370 61.6 thin fill=white
text 393.4 50.4 "2" right size=4.4
poly 280 19.6 310 19.6 310 40.6 280 40.6 thin fill=white
text 303.4 29.4 "4" right size=4.4
text 291 26.5 "1" center bold size=8
poly 310 19.6 340 19.6 340 40.6 310 40.6 thin fill=white
text 333.4 29.4 "5" right size=4.4
text 321 26.5 "1" center bold size=8
poly 340 19.6 370 19.6 370 40.6 340 40.6 thin fill=white
text 363.4 29.4 "7" right size=4.4
poly 370 19.6 400 19.6 400 40.6 370 40.6 thin fill=white
text 393.4 29.4 "6" right size=4.4
text 381 26.5 "1" center bold size=8
text 295 64 "00" center size=6.6
text 325 64 "01" center size=6.6
text 355 64 "11" center size=6.6
text 385 64 "10" center size=6.6
text 276 48.5 "0" right size=6.6
text 276 27.5 "1" right size=6.6
line 280 61.6 265 76.6 thin
text 276 73 "KQ" left italic size=7.2
text 267 62 "J" right italic size=7.2
pline 277.0 22.1 302.5 22.1 303.8 22.3 305.0 22.8 306.0 23.6 306.8 24.6 307.3 25.8 307.5 27.1 307.5 33.1 307.3 34.4 306.8 35.6 306.0 36.6 305.0 37.4 303.8 37.9 302.5 38.1 277.0 38.1 red
pline 403.0 38.1 377.5 38.1 376.2 37.9 375.0 37.4 374.0 36.6 373.2 35.6 372.7 34.4 372.5 33.1 372.5 27.1 372.7 25.8 373.2 24.6 374.0 23.6 375.0 22.8 376.2 22.3 377.5 22.1 403.0 22.1 red
pline 335.5 52.1 335.3 53.4 334.8 54.6 334.0 55.6 333.0 56.4 331.8 56.9 330.5 57.1 319.5 57.1 318.2 56.9 317.0 56.4 316.0 55.6 315.2 54.6 314.7 53.4 314.5 52.1 314.5 29.1 314.7 27.8 315.2 26.6 316.0 25.6 317.0 24.8 318.2 24.3 319.5 24.1 330.5 24.1 331.8 24.3 333.0 24.8 334.0 25.6 334.8 26.6 335.3 27.8 335.5 29.1 335.5 52.1 blue
text 340 7 "JK: JQ′ + K′Q" center bold size=7.2
:::

:::panel
SR flip-flop: Q^{+} = S + R′Q, with SR = 0
JK flip-flop: Q^{+} = JQ′ + K′Q
D flip-flop: Q^{+} = D
T flip-flop: Q^{+} = TQ′ + T′Q = T ⊕ Q
:::

**Excitation (application) table.** For the design we need the opposite: which inputs give a wanted change from Q to Q^{+}? X means don't care.

| Q | Q^{+} | S R | J K | D | T |
|---|---|---|---|---|---|
| 0 | 0 | 0 X | 0 X | 0 | 0 |
| 0 | 1 | 1 0 | 1 X | 1 | 1 |
| 1 | 0 | 0 1 | X 1 | 0 | 1 |
| 1 | 1 | X 0 | X 0 | 1 | 0 |

:::note Example 2 (conversion of flip-flops)
Make a JK flip-flop from (a) a T flip-flop, (b) a D flip-flop.
The new inputs are J, K. (a) T must be 1 when the state has to change: from Q = 0 when J = 1, from Q = 1 when K = 1: **T = JQ′ + KQ**.
(b) D is the next state: **D = JQ′ + K′Q**.
:::

# 3.4 Registers

A **register** is a group of flip-flops with a common clock that stores a binary word. n flip-flops store n bits. A **shift register** can also move its bits to the next flip-flop at each clock pulse.

| Type | Input | Output | Use |
|---|---|---|---|
| **SISO** serial in, serial out | One bit per pulse | One bit per pulse | Delay of n clock pulses |
| **SIPO** serial in, parallel out | One bit per pulse | All bits together | Serial-to-parallel conversion (receiver) |
| **PISO** parallel in, serial out | All bits together | One bit per pulse | Parallel-to-serial conversion (transmitter) |
| **PIPO** parallel in, parallel out | All bits together | All bits together | Storage register, buffer |

## 3.4.1 Serial-in shift register

:::fig Four-bit serial-in shift register (right shift)
type: draw
size: 460 105
poly 91 30.6 129 30.6 129 76.6 91 76.6 thin fill=blue
line 91 66.6 91 66.6 navy
text 94 64 "D" left size=6.6
line 91 40.6 91 40.6 navy
pline 91.0 44.6 97.0 40.6 91.0 36.6 thin
line 129 66.6 129 66.6 navy
text 126 64 "Q" right size=6.6
line 129 40.6 129 40.6 navy
text 126 38 "Q′" right size=6.6
text 110 51 "A" center bold size=8
line 129 66.6 176 66.6 navy
dot 140 66.6
line 140 66.6 140 89.6 navy
text 140 93 "QA" center bold size=7.2
pline 82.0 9.6 82.0 40.6 91.0 40.6 navy
dot 82 9.6
poly 176 30.6 214 30.6 214 76.6 176 76.6 thin fill=blue
line 176 66.6 176 66.6 navy
text 179 64 "D" left size=6.6
line 176 40.6 176 40.6 navy
pline 176.0 44.6 182.0 40.6 176.0 36.6 thin
line 214 66.6 214 66.6 navy
text 211 64 "Q" right size=6.6
line 214 40.6 214 40.6 navy
text 211 38 "Q′" right size=6.6
text 195 51 "B" center bold size=8
line 214 66.6 261 66.6 navy
dot 225 66.6
line 225 66.6 225 89.6 navy
text 225 93 "QB" center bold size=7.2
pline 167.0 9.6 167.0 40.6 176.0 40.6 navy
dot 167 9.6
poly 261 30.6 299 30.6 299 76.6 261 76.6 thin fill=blue
line 261 66.6 261 66.6 navy
text 264 64 "D" left size=6.6
line 261 40.6 261 40.6 navy
pline 261.0 44.6 267.0 40.6 261.0 36.6 thin
line 299 66.6 299 66.6 navy
text 296 64 "Q" right size=6.6
line 299 40.6 299 40.6 navy
text 296 38 "Q′" right size=6.6
text 280 51 "C" center bold size=8
line 299 66.6 346 66.6 navy
dot 310 66.6
line 310 66.6 310 89.6 navy
text 310 93 "QC" center bold size=7.2
pline 252.0 9.6 252.0 40.6 261.0 40.6 navy
dot 252 9.6
poly 346 30.6 384 30.6 384 76.6 346 76.6 thin fill=blue
line 346 66.6 346 66.6 navy
text 349 64 "D" left size=6.6
line 346 40.6 346 40.6 navy
pline 346.0 44.6 352.0 40.6 346.0 36.6 thin
line 384 66.6 384 66.6 navy
text 381 64 "Q" right size=6.6
line 384 40.6 384 40.6 navy
text 381 38 "Q′" right size=6.6
text 365 51 "D" center bold size=8
dot 395 66.6
line 395 66.6 395 89.6 navy
text 395 93 "QD" center bold size=7.2
pline 337.0 9.6 337.0 40.6 346.0 40.6 navy
line 56 9.6 337 9.6 navy
text 53 7 "Clock" right bold size=7.2
line 56 66.6 91 66.6 navy
text 53 64 "Serial in" right bold size=7.2
line 384 66.6 404 66.6 navy
text 407 64 "Serial out" left bold size=7
:::

The output Q of each flip-flop is the D input of the next. With each pulse all bits move one place to the right. After 4 pulses the 4-bit word is stored (**SIPO**: read Q_{A} to Q_{D} together). After 4 more pulses it has left at Q_{D} (**SISO**).

:::note Example 3 (shifting a word)
The bits 1, 0, 1, 1 are applied one after the other to the serial input of a 4-bit right-shift register that contains 0000. Show the states.

| Pulse | Serial input | Q_{A} Q_{B} Q_{C} Q_{D} |
|---|---|---|
| 0 | – | 0 0 0 0 |
| 1 | 1 | 1 0 0 0 |
| 2 | 0 | 0 1 0 0 |
| 3 | 1 | 1 0 1 0 |
| 4 | 1 | 1 1 0 1 |

After four pulses the register contains **1101**: the first bit that entered is at Q_{D}.
:::

## 3.4.2 Parallel loading

To load all bits at the same time, each D input gets a small multiplexer. With **Load/Shift′ = 1** the D inputs take the parallel data I_{A} to I_{D}. With Load/Shift′ = 0 they take the output of the flip-flop on the left. This gives the **PISO** and the **PIPO** register.

:::fig Shift register with parallel loading (three stages)
type: draw
size: 460 126
poly 131 42.6 169 42.6 169 88.6 131 88.6 thin fill=blue
line 131 78.6 131 78.6 navy
text 134 76 "D" left size=6.6
line 131 52.6 131 52.6 navy
pline 131.0 56.6 137.0 52.6 131.0 48.6 thin
line 169 78.6 169 78.6 navy
text 166 76 "Q" right size=6.6
line 169 52.6 169 52.6 navy
text 166 50 "Q′" right size=6.6
text 150 63 "A" center bold size=8
poly 94 62.6 94 94.6 110 88.6 110 68.6 thin fill=cream
line 110 78.6 131 78.6 navy
text 98 82 "1" center size=5.6
text 98 70 "0" center size=5.6
pline 78.0 111.6 78.0 85.6 94.0 85.6 navy
text 78 114 "IA" center bold size=7.2
pline 102.0 65.6 102.0 25.6 navy
dot 102 25.6
pline 122.0 9.6 122.0 52.6 131.0 52.6 navy
dot 122 9.6
line 169 78.6 186 78.6 navy
pline 186.0 78.6 186.0 71.6 204.0 71.6 navy
poly 241 42.6 279 42.6 279 88.6 241 88.6 thin fill=blue
line 241 78.6 241 78.6 navy
text 244 76 "D" left size=6.6
line 241 52.6 241 52.6 navy
pline 241.0 56.6 247.0 52.6 241.0 48.6 thin
line 279 78.6 279 78.6 navy
text 276 76 "Q" right size=6.6
line 279 52.6 279 52.6 navy
text 276 50 "Q′" right size=6.6
text 260 63 "B" center bold size=8
poly 204 62.6 204 94.6 220 88.6 220 68.6 thin fill=cream
line 220 78.6 241 78.6 navy
text 208 82 "1" center size=5.6
text 208 70 "0" center size=5.6
pline 188.0 111.6 188.0 85.6 204.0 85.6 navy
text 188 114 "IB" center bold size=7.2
pline 212.0 65.6 212.0 25.6 navy
dot 212 25.6
pline 232.0 9.6 232.0 52.6 241.0 52.6 navy
dot 232 9.6
line 279 78.6 296 78.6 navy
pline 296.0 78.6 296.0 71.6 314.0 71.6 navy
poly 351 42.6 389 42.6 389 88.6 351 88.6 thin fill=blue
line 351 78.6 351 78.6 navy
text 354 76 "D" left size=6.6
line 351 52.6 351 52.6 navy
pline 351.0 56.6 357.0 52.6 351.0 48.6 thin
line 389 78.6 389 78.6 navy
text 386 76 "Q" right size=6.6
line 389 52.6 389 52.6 navy
text 386 50 "Q′" right size=6.6
text 370 63 "C" center bold size=8
poly 314 62.6 314 94.6 330 88.6 330 68.6 thin fill=cream
line 330 78.6 351 78.6 navy
text 318 82 "1" center size=5.6
text 318 70 "0" center size=5.6
pline 298.0 111.6 298.0 85.6 314.0 85.6 navy
text 298 114 "IC" center bold size=7.2
pline 322.0 65.6 322.0 25.6 navy
dot 322 25.6
pline 342.0 9.6 342.0 52.6 351.0 52.6 navy
dot 342 9.6
line 389 78.6 418 78.6 navy
line 50 71.6 94 71.6 navy
text 47 69 "Serial in" right bold size=7
line 50 25.6 322 25.6 navy
text 47 23 "Load/Shift′" right bold size=7
line 50 9.6 342 9.6 navy
text 47 7 "Clock" right bold size=7
text 421 76 "Out" left bold size=7.2
:::

## 3.4.3 Universal shift register

A **universal shift register** can hold, shift right, shift left and load in parallel. Each stage has a **4-to-1 multiplexer** in front of its D flip-flop.

:::fig One stage of a universal shift register
type: draw
size: 460 133.4
poly 180 21 180 105 222 93 222 33 thin fill=cream
text 206 64.4 "4-to-1" center bold size=6.8
text 206 55.4 "MUX" center size=6.6
line 170 93 180 93 navy
text 183.5 90.4 "3" left size=6
text 166 90.4 "Ii (parallel data): load" right size=6.8
line 170 75 180 75 navy
text 183.5 72.4 "2" left size=6
text 166 72.4 "output of the stage on the right: shift left" right size=6.8
line 170 55 180 55 navy
text 183.5 52.4 "1" left size=6
text 166 52.4 "output of the stage on the left: shift right" right size=6.8
line 170 33 180 33 navy
text 183.5 30.4 "0" left size=6
text 166 30.4 "Qi: hold" right size=6.8
line 222 63 280 63 navy
poly 280 27 318 27 318 73 280 73 thin fill=blue
line 280 63 280 63 navy
text 283 60.4 "D" left size=6.6
line 280 37 280 37 navy
pline 280.0 41 286.0 37 280.0 33 thin
line 318 63 318 63 navy
text 315 60.4 "Q" right size=6.6
line 318 37 318 37 navy
text 315 34.4 "Q′" right size=6.6
line 318 63 350 63 navy
text 354 60.4 "Qi" left bold size=7.6
dot 336 63
pline 336.0 63 336.0 7 174.0 7 174.0 33 navy
dot 174 33
line 262 37 280 37 navy
text 259 34.4 "Clock" right bold size=7
pline 196.0 100.4 196.0 119 navy
pline 208.0 97 208.0 119 navy
text 194 121.4 "S1" right bold size=7
text 210 121.4 "S0" left bold size=7
:::

| S_{1} | S_{0} | Operation | D input of stage i |
|---|---|---|---|
| 0 | 0 | Hold (no change) | Q_{i} |
| 0 | 1 | Shift right | Output of the stage on the left |
| 1 | 0 | Shift left | Output of the stage on the right |
| 1 | 1 | Parallel load | I_{i} |

**Applications of shift registers:** serial-parallel conversion, time delay, multiplication and division by 2 (shift by one place), ring and Johnson counters, sequence generators.

# 3.5 Binary Ripple Counters

A **counter** is a register that goes through a fixed sequence of states with the clock pulses. The number of different states is the **modulus**. A **binary counter** with n flip-flops counts from 0 to 2^{n} − 1 (**mod-2^{n}**).

In a **ripple (asynchronous) counter** only the first flip-flop gets the clock. The output of each flip-flop is the **clock of the next**.

:::fig Four-bit binary ripple counter (up counter)
type: draw
size: 460 81.4
poly 90 7 130 7 130 53 90 53 thin fill=blue
line 90 43 90 43 navy
text 93 40.4 "T" left size=6.6
line 85.4 17 85.4 17 navy
circle 87.7 17 2.3 thin fill=white
pline 90.0 21 96.0 17 90.0 13 thin
line 130 43 130 43 navy
text 127 40.4 "Q" right size=6.6
line 78 43 90 43 navy
text 76 40.4 "1" right bold size=7
line 130 43 143 43 navy
dot 143 43
line 143 43 143 66 navy
text 143 69.4 "Q0" center bold size=7.4
pline 143.0 43 143.0 17 175.4 17 navy
poly 180 7 220 7 220 53 180 53 thin fill=blue
line 180 43 180 43 navy
text 183 40.4 "T" left size=6.6
line 175.4 17 175.4 17 navy
circle 177.7 17 2.3 thin fill=white
pline 180.0 21 186.0 17 180.0 13 thin
line 220 43 220 43 navy
text 217 40.4 "Q" right size=6.6
line 168 43 180 43 navy
text 166 40.4 "1" right bold size=7
line 220 43 233 43 navy
dot 233 43
line 233 43 233 66 navy
text 233 69.4 "Q1" center bold size=7.4
pline 233.0 43 233.0 17 265.4 17 navy
poly 270 7 310 7 310 53 270 53 thin fill=blue
line 270 43 270 43 navy
text 273 40.4 "T" left size=6.6
line 265.4 17 265.4 17 navy
circle 267.7 17 2.3 thin fill=white
pline 270.0 21 276.0 17 270.0 13 thin
line 310 43 310 43 navy
text 307 40.4 "Q" right size=6.6
line 258 43 270 43 navy
text 256 40.4 "1" right bold size=7
line 310 43 323 43 navy
dot 323 43
line 323 43 323 66 navy
text 323 69.4 "Q2" center bold size=7.4
pline 323.0 43 323.0 17 355.4 17 navy
poly 360 7 400 7 400 53 360 53 thin fill=blue
line 360 43 360 43 navy
text 363 40.4 "T" left size=6.6
line 355.4 17 355.4 17 navy
circle 357.7 17 2.3 thin fill=white
pline 360.0 21 366.0 17 360.0 13 thin
line 400 43 400 43 navy
text 397 40.4 "Q" right size=6.6
line 348 43 360 43 navy
text 346 40.4 "1" right bold size=7
line 400 43 413 43 navy
dot 413 43
line 413 43 413 66 navy
text 413 69.4 "Q3" center bold size=7.4
line 56 17 85.4 17 navy
text 53 14.4 "Clock" right bold size=7.2
:::

All flip-flops have T = 1 (or J = K = 1), so they toggle at each negative edge of their clock. Q_{0} toggles at each pulse, Q_{1} when Q_{0} goes from 1 to 0, Q_{2} when Q_{1} goes from 1 to 0, and so on.

:::fig Timing diagram of the 4-bit ripple counter (changes at the negative edge)
type: draw
size: 460 119.6
line 60 16.6 60 113.6 cons
line 82 16.6 82 113.6 cons
line 104 16.6 104 113.6 cons
line 126 16.6 126 113.6 cons
line 148 16.6 148 113.6 cons
line 170 16.6 170 113.6 cons
line 192 16.6 192 113.6 cons
line 214 16.6 214 113.6 cons
line 236 16.6 236 113.6 cons
line 258 16.6 258 113.6 cons
line 280 16.6 280 113.6 cons
line 302 16.6 302 113.6 cons
line 324 16.6 324 113.6 cons
line 346 16.6 346 113.6 cons
line 368 16.6 368 113.6 cons
line 390 16.6 390 113.6 cons
line 412 16.6 412 113.6 cons
line 434 16.6 434 113.6 cons
pline 60.0 110.6 71.0 110.6 71.0 99.6 82.0 99.6 82.0 110.6 93.0 110.6 93.0 99.6 104.0 99.6 104.0 110.6 115.0 110.6 115.0 99.6 126.0 99.6 126.0 110.6 137.0 110.6 137.0 99.6 148.0 99.6 148.0 110.6 159.0 110.6 159.0 99.6 170.0 99.6 170.0 110.6 181.0 110.6 181.0 99.6 192.0 99.6 192.0 110.6 203.0 110.6 203.0 99.6 214.0 99.6 214.0 110.6 225.0 110.6 225.0 99.6 236.0 99.6 236.0 110.6 247.0 110.6 247.0 99.6 258.0 99.6 258.0 110.6 269.0 110.6 269.0 99.6 280.0 99.6 280.0 110.6 291.0 110.6 291.0 99.6 302.0 99.6 302.0 110.6 313.0 110.6 313.0 99.6 324.0 99.6 324.0 110.6 335.0 110.6 335.0 99.6 346.0 99.6 346.0 110.6 357.0 110.6 357.0 99.6 368.0 99.6 368.0 110.6 379.0 110.6 379.0 99.6 390.0 99.6 390.0 110.6 401.0 110.6 401.0 99.6 412.0 99.6 412.0 110.6 423.0 110.6 423.0 99.6 434.0 99.6 navy
text 54 102.5 "Clock" right bold size=7.4
pline 60.0 79.6 71.0 79.6 71.0 90.6 82.0 90.6 82.0 90.6 93.0 90.6 93.0 79.6 104.0 79.6 104.0 79.6 115.0 79.6 115.0 90.6 126.0 90.6 126.0 90.6 137.0 90.6 137.0 79.6 148.0 79.6 148.0 79.6 159.0 79.6 159.0 90.6 170.0 90.6 170.0 90.6 181.0 90.6 181.0 79.6 192.0 79.6 192.0 79.6 203.0 79.6 203.0 90.6 214.0 90.6 214.0 90.6 225.0 90.6 225.0 79.6 236.0 79.6 236.0 79.6 247.0 79.6 247.0 90.6 258.0 90.6 258.0 90.6 269.0 90.6 269.0 79.6 280.0 79.6 280.0 79.6 291.0 79.6 291.0 90.6 302.0 90.6 302.0 90.6 313.0 90.6 313.0 79.6 324.0 79.6 324.0 79.6 335.0 79.6 335.0 90.6 346.0 90.6 346.0 90.6 357.0 90.6 357.0 79.6 368.0 79.6 368.0 79.6 379.0 79.6 379.0 90.6 390.0 90.6 390.0 90.6 401.0 90.6 401.0 79.6 412.0 79.6 412.0 79.6 423.0 79.6 423.0 90.6 434.0 90.6 blue
text 54 82.5 "Q0" right bold size=7.4
pline 60.0 59.6 71.0 59.6 71.0 59.6 82.0 59.6 82.0 59.6 93.0 59.6 93.0 70.6 104.0 70.6 104.0 70.6 115.0 70.6 115.0 70.6 126.0 70.6 126.0 70.6 137.0 70.6 137.0 59.6 148.0 59.6 148.0 59.6 159.0 59.6 159.0 59.6 170.0 59.6 170.0 59.6 181.0 59.6 181.0 70.6 192.0 70.6 192.0 70.6 203.0 70.6 203.0 70.6 214.0 70.6 214.0 70.6 225.0 70.6 225.0 59.6 236.0 59.6 236.0 59.6 247.0 59.6 247.0 59.6 258.0 59.6 258.0 59.6 269.0 59.6 269.0 70.6 280.0 70.6 280.0 70.6 291.0 70.6 291.0 70.6 302.0 70.6 302.0 70.6 313.0 70.6 313.0 59.6 324.0 59.6 324.0 59.6 335.0 59.6 335.0 59.6 346.0 59.6 346.0 59.6 357.0 59.6 357.0 70.6 368.0 70.6 368.0 70.6 379.0 70.6 379.0 70.6 390.0 70.6 390.0 70.6 401.0 70.6 401.0 59.6 412.0 59.6 412.0 59.6 423.0 59.6 423.0 59.6 434.0 59.6 blue
text 54 62.5 "Q1" right bold size=7.4
pline 60.0 39.6 71.0 39.6 71.0 39.6 82.0 39.6 82.0 39.6 93.0 39.6 93.0 39.6 104.0 39.6 104.0 39.6 115.0 39.6 115.0 39.6 126.0 39.6 126.0 39.6 137.0 39.6 137.0 50.6 148.0 50.6 148.0 50.6 159.0 50.6 159.0 50.6 170.0 50.6 170.0 50.6 181.0 50.6 181.0 50.6 192.0 50.6 192.0 50.6 203.0 50.6 203.0 50.6 214.0 50.6 214.0 50.6 225.0 50.6 225.0 39.6 236.0 39.6 236.0 39.6 247.0 39.6 247.0 39.6 258.0 39.6 258.0 39.6 269.0 39.6 269.0 39.6 280.0 39.6 280.0 39.6 291.0 39.6 291.0 39.6 302.0 39.6 302.0 39.6 313.0 39.6 313.0 50.6 324.0 50.6 324.0 50.6 335.0 50.6 335.0 50.6 346.0 50.6 346.0 50.6 357.0 50.6 357.0 50.6 368.0 50.6 368.0 50.6 379.0 50.6 379.0 50.6 390.0 50.6 390.0 50.6 401.0 50.6 401.0 39.6 412.0 39.6 412.0 39.6 423.0 39.6 423.0 39.6 434.0 39.6 blue
text 54 42.5 "Q2" right bold size=7.4
pline 60.0 19.6 71.0 19.6 71.0 19.6 82.0 19.6 82.0 19.6 93.0 19.6 93.0 19.6 104.0 19.6 104.0 19.6 115.0 19.6 115.0 19.6 126.0 19.6 126.0 19.6 137.0 19.6 137.0 19.6 148.0 19.6 148.0 19.6 159.0 19.6 159.0 19.6 170.0 19.6 170.0 19.6 181.0 19.6 181.0 19.6 192.0 19.6 192.0 19.6 203.0 19.6 203.0 19.6 214.0 19.6 214.0 19.6 225.0 19.6 225.0 30.6 236.0 30.6 236.0 30.6 247.0 30.6 247.0 30.6 258.0 30.6 258.0 30.6 269.0 30.6 269.0 30.6 280.0 30.6 280.0 30.6 291.0 30.6 291.0 30.6 302.0 30.6 302.0 30.6 313.0 30.6 313.0 30.6 324.0 30.6 324.0 30.6 335.0 30.6 335.0 30.6 346.0 30.6 346.0 30.6 357.0 30.6 357.0 30.6 368.0 30.6 368.0 30.6 379.0 30.6 379.0 30.6 390.0 30.6 390.0 30.6 401.0 30.6 401.0 19.6 412.0 19.6 412.0 19.6 423.0 19.6 423.0 19.6 434.0 19.6 red
text 54 22.5 "Q3" right bold size=7.4
text 82 7 "1" center size=5.8
text 104 7 "2" center size=5.8
text 126 7 "3" center size=5.8
text 148 7 "4" center size=5.8
text 170 7 "5" center size=5.8
text 192 7 "6" center size=5.8
text 214 7 "7" center size=5.8
text 236 7 "8" center size=5.8
text 258 7 "9" center size=5.8
text 280 7 "10" center size=5.8
text 302 7 "11" center size=5.8
text 324 7 "12" center size=5.8
text 346 7 "13" center size=5.8
text 368 7 "14" center size=5.8
text 390 7 "15" center size=5.8
text 412 7 "0" center size=5.8
text 54 7 "state" right italic size=6.4
:::

- **Frequency division:** f(Q_{0}) = f/2, f(Q_{1}) = f/4, f(Q_{2}) = f/8, f(Q_{3}) = f/16.
- **Down counter:** connect **Q′** of each flip-flop to the clock of the next (or use positive-edge flip-flops with Q).
- **Delay:** the change ripples through the flip-flops one after the other. The last output is ready after **n × t_{pd}**. During this time false states appear for a short time. So the clock period must be greater than n × t_{pd}.

:::note Example 4 (maximum frequency of a ripple counter)
Each flip-flop of a 4-bit ripple counter has a delay of 25 ns. Find the maximum clock frequency. What is the output frequency at Q_{3} for a clock of 8 MHz?
Total delay = 4 × 25 = 100 ns. f_{max} = 1/100 ns = **10 MHz**. f(Q_{3}) = 8 MHz/16 = **500 kHz**.
:::

:::note Example 5 (number of flip-flops)
How many flip-flops are necessary for a mod-60 counter?
2^{5} = 32 is too small, 2^{6} = 64 is enough: **6 flip-flops**.
:::

**Mod-n ripple counter:** a gate detects the state n and clears all flip-flops at once. For a **decade (mod-10) counter** a NAND gate with the inputs Q_{3} and Q_{1} gives a clear pulse as soon as the count is 1010. The state 1010 lasts only for a very short time.

# 3.6 Synchronous Binary Counters

In a **synchronous counter** all flip-flops get the **same clock** and change at the same time. The inputs T decide which flip-flops toggle.

Look at the binary sequence: Q_{0} changes at every pulse. Q_{1} changes when Q_{0} = 1. Q_{2} changes when Q_{1}Q_{0} = 11. Q_{3} changes when Q_{2}Q_{1}Q_{0} = 111:

:::panel
T_{0} = 1, T_{1} = Q_{0}, T_{2} = Q_{1}Q_{0}, T_{3} = Q_{2}Q_{1}Q_{0}
:::

:::fig Four-bit synchronous binary counter
type: draw
size: 460 105
poly 80 26.6 120 26.6 120 72.6 80 72.6 thin fill=blue
line 80 62.6 80 62.6 navy
text 83 60 "T" left size=6.6
line 80 36.6 80 36.6 navy
pline 80.0 40.6 86.0 36.6 80.0 32.6 thin
line 120 62.6 120 62.6 navy
text 117 60 "Q" right size=6.6
line 120 62.6 130 62.6 navy
text 130 93 "Q0" center bold size=7.4
line 130 62.6 130 89.6 navy
dot 130 62.6
pline 70.0 9.6 70.0 36.6 80.0 36.6 navy
dot 70 9.6
poly 170 26.6 210 26.6 210 72.6 170 72.6 thin fill=blue
line 170 62.6 170 62.6 navy
text 173 60 "T" left size=6.6
line 170 36.6 170 36.6 navy
pline 170.0 40.6 176.0 36.6 170.0 32.6 thin
line 210 62.6 210 62.6 navy
text 207 60 "Q" right size=6.6
line 210 62.6 220 62.6 navy
text 220 93 "Q1" center bold size=7.4
line 220 62.6 220 89.6 navy
dot 220 62.6
pline 160.0 9.6 160.0 36.6 170.0 36.6 navy
dot 160 9.6
poly 270 26.6 310 26.6 310 72.6 270 72.6 thin fill=blue
line 270 62.6 270 62.6 navy
text 273 60 "T" left size=6.6
line 270 36.6 270 36.6 navy
pline 270.0 40.6 276.0 36.6 270.0 32.6 thin
line 310 62.6 310 62.6 navy
text 307 60 "Q" right size=6.6
line 310 62.6 320 62.6 navy
text 320 93 "Q2" center bold size=7.4
line 320 62.6 320 89.6 navy
dot 320 62.6
pline 260.0 9.6 260.0 36.6 270.0 36.6 navy
dot 260 9.6
poly 370 26.6 410 26.6 410 72.6 370 72.6 thin fill=blue
line 370 62.6 370 62.6 navy
text 373 60 "T" left size=6.6
line 370 36.6 370 36.6 navy
pline 370.0 40.6 376.0 36.6 370.0 32.6 thin
line 410 62.6 410 62.6 navy
text 407 60 "Q" right size=6.6
line 410 62.6 420 62.6 navy
text 420 93 "Q3" center bold size=7.4
line 420 62.6 420 89.6 navy
dot 420 62.6
pline 360.0 9.6 360.0 36.6 370.0 36.6 navy
line 50 9.6 360 9.6 navy
text 47 7 "Clock" right bold size=7.2
line 56 62.6 80 62.6 navy
text 53 60 "1" right bold size=7.4
line 130 62.6 170 62.6 navy
poly 240 53.6 251 53.6 252.6 53.7 254.1 54.1 255.5 54.8 256.8 55.7 257.9 56.8 258.8 58.1 259.5 59.5 259.9 61 260 62.6 259.9 64.2 259.5 65.7 258.8 67.1 257.9 68.4 256.8 69.5 255.5 70.4 254.1 71.1 252.6 71.5 251 71.6 240 71.6 fill=blue
line 220 67.1 240 67.1 navy
pline 220.0 62.6 220.0 67.1 navy
pline 130.0 79.6 228.0 79.6 228.0 58.1 240.0 58.1 navy
dot 130 79.6
line 260 62.6 270 62.6 navy
poly 340 53.6 351 53.6 352.6 53.7 354.1 54.1 355.5 54.8 356.8 55.7 357.9 56.8 358.8 58.1 359.5 59.5 359.9 61 360 62.6 359.9 64.2 359.5 65.7 358.8 67.1 357.9 68.4 356.8 69.5 355.5 70.4 354.1 71.1 352.6 71.5 351 71.6 340 71.6 fill=blue
pline 320.0 62.6 320.0 67.1 340.0 67.1 navy
dot 265 62.6
pline 265.0 62.6 265.0 81.6 332.0 81.6 332.0 58.1 340.0 58.1 navy
line 360 62.6 370 62.6 navy
:::

With a **count enable** E: T_{0} = E, T_{1} = E Q_{0} and so on. The counter counts for E = 1 and holds for E = 0.

**Down counter:** a bit changes when all lower bits are 0: T_{1} = Q_{0}′, T_{2} = Q_{1}′Q_{0}′, T_{3} = Q_{2}′Q_{1}′Q_{0}′.

**Up/down counter** with control input U (U = 1 up, U = 0 down): T_{1} = UQ_{0} + U′Q_{0}′, T_{2} = UQ_{1}Q_{0} + U′Q_{1}′Q_{0}′.

| Ripple (asynchronous) counter | Synchronous counter |
|---|---|
| Clock only at the first flip-flop | Common clock at all flip-flops |
| Flip-flops change one after the other | All change at the same time |
| Slow: delay n × t_{pd} | Fast: delay of one flip-flop and the gates |
| Few parts, simple | More gates |
| False states during the change | No false states |
| Used for frequency division | Used in fast digital systems |

:::note Example 6 (maximum frequency of a synchronous counter)
In a synchronous 4-bit counter t_{pd} of a flip-flop is 25 ns, of an AND gate 10 ns, and the set-up time is 5 ns. All T inputs are made with one gate each. Find the maximum frequency.
Period = 25 + 10 + 5 = 40 ns. f_{max} = 1/40 ns = **25 MHz**, compared with 10 MHz for the ripple counter.
:::

# 3.7 Counters Based on Shift Registers

## 3.7.1 Ring counter

In a **ring counter** the output of the last flip-flop is connected to the input of the first. The register is loaded with **one 1**, which moves in a circle. n flip-flops give **n states** (mod-n).

:::fig Four-bit ring counter: QD goes back to the first stage
type: draw
size: 460 115.6
poly 91 30.6 129 30.6 129 76.6 91 76.6 thin fill=blue
line 91 66.6 91 66.6 navy
text 94 64 "D" left size=6.6
line 91 40.6 91 40.6 navy
pline 91.0 44.6 97.0 40.6 91.0 36.6 thin
line 129 66.6 129 66.6 navy
text 126 64 "Q" right size=6.6
line 129 40.6 129 40.6 navy
text 126 38 "Q′" right size=6.6
text 110 51 "A" center bold size=8
line 129 66.6 176 66.6 navy
dot 140 66.6
line 140 66.6 140 89.6 navy
text 140 93 "QA" center bold size=7.2
pline 82.0 9.6 82.0 40.6 91.0 40.6 navy
dot 82 9.6
poly 176 30.6 214 30.6 214 76.6 176 76.6 thin fill=blue
line 176 66.6 176 66.6 navy
text 179 64 "D" left size=6.6
line 176 40.6 176 40.6 navy
pline 176.0 44.6 182.0 40.6 176.0 36.6 thin
line 214 66.6 214 66.6 navy
text 211 64 "Q" right size=6.6
line 214 40.6 214 40.6 navy
text 211 38 "Q′" right size=6.6
text 195 51 "B" center bold size=8
line 214 66.6 261 66.6 navy
dot 225 66.6
line 225 66.6 225 89.6 navy
text 225 93 "QB" center bold size=7.2
pline 167.0 9.6 167.0 40.6 176.0 40.6 navy
dot 167 9.6
poly 261 30.6 299 30.6 299 76.6 261 76.6 thin fill=blue
line 261 66.6 261 66.6 navy
text 264 64 "D" left size=6.6
line 261 40.6 261 40.6 navy
pline 261.0 44.6 267.0 40.6 261.0 36.6 thin
line 299 66.6 299 66.6 navy
text 296 64 "Q" right size=6.6
line 299 40.6 299 40.6 navy
text 296 38 "Q′" right size=6.6
text 280 51 "C" center bold size=8
line 299 66.6 346 66.6 navy
dot 310 66.6
line 310 66.6 310 89.6 navy
text 310 93 "QC" center bold size=7.2
pline 252.0 9.6 252.0 40.6 261.0 40.6 navy
dot 252 9.6
poly 346 30.6 384 30.6 384 76.6 346 76.6 thin fill=blue
line 346 66.6 346 66.6 navy
text 349 64 "D" left size=6.6
line 346 40.6 346 40.6 navy
pline 346.0 44.6 352.0 40.6 346.0 36.6 thin
line 384 66.6 384 66.6 navy
text 381 64 "Q" right size=6.6
line 384 40.6 384 40.6 navy
text 381 38 "Q′" right size=6.6
text 365 51 "D" center bold size=8
dot 395 66.6
line 395 66.6 395 89.6 navy
text 395 93 "QD" center bold size=7.2
pline 337.0 9.6 337.0 40.6 346.0 40.6 navy
line 56 9.6 337 9.6 navy
text 53 7 "Clock" right bold size=7.2
pline 384.0 66.6 412.0 66.6 412.0 109.6 74.0 109.6 74.0 66.6 91.0 66.6 navy
:::

| Pulse | Ring counter Q_{A}Q_{B}Q_{C}Q_{D} | Johnson counter Q_{A}Q_{B}Q_{C}Q_{D} |
|---|---|---|
| 0 | 1 0 0 0 | 0 0 0 0 |
| 1 | 0 1 0 0 | 1 0 0 0 |
| 2 | 0 0 1 0 | 1 1 0 0 |
| 3 | 0 0 0 1 | 1 1 1 0 |
| 4 | 1 0 0 0 (repeats) | 1 1 1 1 |
| 5 | | 0 1 1 1 |
| 6 | | 0 0 1 1 |
| 7 | | 0 0 0 1 |
| 8 | | 0 0 0 0 (repeats) |

## 3.7.2 Johnson (twisted-ring) counter

In a **Johnson counter** the **complemented** output Q_{D}′ of the last flip-flop goes to the input of the first. n flip-flops give **2n states** (mod-2n).

:::fig Four-bit Johnson counter: the complement of QD goes back
type: draw
size: 460 115.6
poly 91 30.6 129 30.6 129 76.6 91 76.6 thin fill=blue
line 91 66.6 91 66.6 navy
text 94 64 "D" left size=6.6
line 91 40.6 91 40.6 navy
pline 91.0 44.6 97.0 40.6 91.0 36.6 thin
line 129 66.6 129 66.6 navy
text 126 64 "Q" right size=6.6
line 129 40.6 129 40.6 navy
text 126 38 "Q′" right size=6.6
text 110 51 "A" center bold size=8
line 129 66.6 176 66.6 navy
dot 140 66.6
line 140 66.6 140 89.6 navy
text 140 93 "QA" center bold size=7.2
pline 82.0 9.6 82.0 40.6 91.0 40.6 navy
dot 82 9.6
poly 176 30.6 214 30.6 214 76.6 176 76.6 thin fill=blue
line 176 66.6 176 66.6 navy
text 179 64 "D" left size=6.6
line 176 40.6 176 40.6 navy
pline 176.0 44.6 182.0 40.6 176.0 36.6 thin
line 214 66.6 214 66.6 navy
text 211 64 "Q" right size=6.6
line 214 40.6 214 40.6 navy
text 211 38 "Q′" right size=6.6
text 195 51 "B" center bold size=8
line 214 66.6 261 66.6 navy
dot 225 66.6
line 225 66.6 225 89.6 navy
text 225 93 "QB" center bold size=7.2
pline 167.0 9.6 167.0 40.6 176.0 40.6 navy
dot 167 9.6
poly 261 30.6 299 30.6 299 76.6 261 76.6 thin fill=blue
line 261 66.6 261 66.6 navy
text 264 64 "D" left size=6.6
line 261 40.6 261 40.6 navy
pline 261.0 44.6 267.0 40.6 261.0 36.6 thin
line 299 66.6 299 66.6 navy
text 296 64 "Q" right size=6.6
line 299 40.6 299 40.6 navy
text 296 38 "Q′" right size=6.6
text 280 51 "C" center bold size=8
line 299 66.6 346 66.6 navy
dot 310 66.6
line 310 66.6 310 89.6 navy
text 310 93 "QC" center bold size=7.2
pline 252.0 9.6 252.0 40.6 261.0 40.6 navy
dot 252 9.6
poly 346 30.6 384 30.6 384 76.6 346 76.6 thin fill=blue
line 346 66.6 346 66.6 navy
text 349 64 "D" left size=6.6
line 346 40.6 346 40.6 navy
pline 346.0 44.6 352.0 40.6 346.0 36.6 thin
line 384 66.6 384 66.6 navy
text 381 64 "Q" right size=6.6
line 384 40.6 384 40.6 navy
text 381 38 "Q′" right size=6.6
text 365 51 "D" center bold size=8
dot 395 66.6
line 395 66.6 395 89.6 navy
text 395 93 "QD" center bold size=7.2
pline 337.0 9.6 337.0 40.6 346.0 40.6 navy
line 56 9.6 337 9.6 navy
text 53 7 "Clock" right bold size=7.2
line 384 66.6 395 66.6 navy
pline 384.0 40.6 412.0 40.6 412.0 109.6 74.0 109.6 74.0 66.6 91.0 66.6 navy
:::

| Point | Ring counter | Johnson counter | Binary counter |
|---|---|---|---|
| States with n flip-flops | n | 2n | 2^{n} |
| Feedback | Q of the last stage | Q′ of the last stage | T or J, K logic |
| Decoding of a state | No gates: each output is one state | One 2-input AND gate for each state | One n-input AND gate for each state |
| Unused states (n = 4) | 12 | 8 | 0 |
| Start | One 1 must be loaded | Start from 0000 | Any state |

If the counter enters an **unused state** because of noise, it may stay in a wrong sequence. A **self-correcting** counter returns to the right sequence. For the 4-bit ring counter this is done with **D_{A} = (Q_{A} + Q_{B} + Q_{C})′**: a 1 enters only when the first three bits are 0.

# 3.8 Design of a Synchronous Mod-n Counter

**Design steps**

1. Find the number of flip-flops: the smallest n with 2^{n} ≥ N.
2. Draw the **state diagram** and write the table of present state and next state.
3. Choose the type of flip-flop and fill in its inputs with the **excitation table**.
4. Unused states are **don't cares** (X).
5. Simplify every flip-flop input with a K-map.
6. Draw the logic diagram. Check what happens in the unused states.

:::note Example 7 (mod-6 counter: state table)
Design a synchronous mod-6 counter that counts 0, 1, 2, 3, 4, 5, 0 ... with (a) T, (b) JK, (c) D and (d) SR flip-flops.
2^{3} = 8 ≥ 6, so 3 flip-flops A, B, C are necessary (A = most significant bit). The states 110 and 111 are unused.

| Present A B C | Next A^{+}B^{+}C^{+} | T_{A} T_{B} T_{C} | J_{A}K_{A} J_{B}K_{B} J_{C}K_{C} | S_{A}R_{A} S_{B}R_{B} S_{C}R_{C} |
|---|---|---|---|---|
| 0 0 0 | 0 0 1 | 0 0 1 | 0X 0X 1X | 0X 0X 10 |
| 0 0 1 | 0 1 0 | 0 1 1 | 0X 1X X1 | 0X 10 01 |
| 0 1 0 | 0 1 1 | 0 0 1 | 0X X0 1X | 0X X0 10 |
| 0 1 1 | 1 0 0 | 1 1 1 | 1X X1 X1 | 10 01 01 |
| 1 0 0 | 1 0 1 | 0 0 1 | X0 0X 1X | X0 0X 10 |
| 1 0 1 | 0 0 0 | 1 0 1 | X1 0X X1 | 01 0X 01 |
| 1 1 0, 1 1 1 | X X X | X X X | XX XX XX | XX XX XX |

For D flip-flops the inputs D_{A}D_{B}D_{C} are equal to the next state.
:::

:::fig State diagram of the mod-6 counter
type: draw
size: 460 130
arrow 242.4 107.7 293.3 92.3 navy
arrow 305.7 75.5 305.7 55.5 navy
arrow 293.3 38.7 242.4 23.3 navy
arrow 217.6 23.3 166.7 38.7 navy
arrow 154.3 55.5 154.3 75.5 navy
arrow 166.7 92.3 217.6 107.7 navy
circle 230 111.5 12.5 thin fill=blue
text 230 108.9 "000" center bold size=7.2
circle 305.7 88.5 12.5 thin fill=blue
text 305.7 85.9 "001" center bold size=7.2
circle 305.7 42.5 12.5 thin fill=blue
text 305.7 39.9 "010" center bold size=7.2
circle 230 19.5 12.5 thin fill=blue
text 230 16.9 "011" center bold size=7.2
circle 154.3 42.5 12.5 thin fill=blue
text 154.3 39.9 "100" center bold size=7.2
circle 154.3 88.5 12.5 thin fill=blue
text 154.3 85.9 "101" center bold size=7.2
circle 390 65.5 12.5 thin fill=grey
text 390 62.9 "110" center bold size=7.2
circle 430 65.5 12.5 thin fill=grey
text 430 62.9 "111" center bold size=7.2
text 410 42.9 "unused states" center italic size=6.8
:::

## 3.8.1 Design with clocked T flip-flops

:::fig Maps for the T flip-flops (squares 6 and 7 are unused states)
type: draw
size: 460 83
poly 80 39.6 104 39.6 104 59.6 80 59.6 thin fill=white
text 97.4 48.4 "0" right size=4.4
poly 104 39.6 128 39.6 128 59.6 104 59.6 thin fill=white
text 121.4 48.4 "1" right size=4.4
poly 128 39.6 152 39.6 152 59.6 128 59.6 thin fill=white
text 145.4 48.4 "3" right size=4.4
text 136 46 "1" center bold size=8
poly 152 39.6 176 39.6 176 59.6 152 59.6 thin fill=white
text 169.4 48.4 "2" right size=4.4
poly 80 19.6 104 19.6 104 39.6 80 39.6 thin fill=white
text 97.4 28.4 "4" right size=4.4
poly 104 19.6 128 19.6 128 39.6 104 39.6 thin fill=white
text 121.4 28.4 "5" right size=4.4
text 112 26 "1" center bold size=8
poly 128 19.6 152 19.6 152 39.6 128 39.6 thin fill=white
text 145.4 28.4 "7" right size=4.4
text 136 26 "X" center bold size=8
poly 152 19.6 176 19.6 176 39.6 152 39.6 thin fill=white
text 169.4 28.4 "6" right size=4.4
text 160 26 "X" center bold size=8
text 92 62 "00" center size=6.6
text 116 62 "01" center size=6.6
text 140 62 "11" center size=6.6
text 164 62 "10" center size=6.6
text 76 47 "0" right size=6.6
text 76 27 "1" right size=6.6
line 80 59.6 65 74.6 thin
text 76 71 "BC" left italic size=7.2
text 67 60 "A" right italic size=7.2
pline 149.5 52.1 149.3 53.4 148.8 54.6 148.0 55.6 147.0 56.4 145.8 56.9 144.5 57.1 135.5 57.1 134.2 56.9 133.0 56.4 132.0 55.6 131.2 54.6 130.7 53.4 130.5 52.1 130.5 27.1 130.7 25.8 131.2 24.6 132.0 23.6 133.0 22.8 134.2 22.3 135.5 22.1 144.5 22.1 145.8 22.3 147.0 22.8 148.0 23.6 148.8 24.6 149.3 25.8 149.5 27.1 149.5 52.1 red
pline 147.5 30.1 147.3 31.4 146.8 32.6 146.0 33.6 145.0 34.4 143.8 34.9 142.5 35.1 113.5 35.1 112.2 34.9 111.0 34.4 110.0 33.6 109.2 32.6 108.7 31.4 108.5 30.1 108.5 29.1 108.7 27.8 109.2 26.6 110.0 25.6 111.0 24.8 112.2 24.3 113.5 24.1 142.5 24.1 143.8 24.3 145.0 24.8 146.0 25.6 146.8 26.6 147.3 27.8 147.5 29.1 147.5 30.1 blue
text 128 7 "TA = AC + BC" center bold size=7.2
poly 270 39.6 294 39.6 294 59.6 270 59.6 thin fill=white
text 287.4 48.4 "0" right size=4.4
poly 294 39.6 318 39.6 318 59.6 294 59.6 thin fill=white
text 311.4 48.4 "1" right size=4.4
text 302 46 "1" center bold size=8
poly 318 39.6 342 39.6 342 59.6 318 59.6 thin fill=white
text 335.4 48.4 "3" right size=4.4
text 326 46 "1" center bold size=8
poly 342 39.6 366 39.6 366 59.6 342 59.6 thin fill=white
text 359.4 48.4 "2" right size=4.4
poly 270 19.6 294 19.6 294 39.6 270 39.6 thin fill=white
text 287.4 28.4 "4" right size=4.4
poly 294 19.6 318 19.6 318 39.6 294 39.6 thin fill=white
text 311.4 28.4 "5" right size=4.4
poly 318 19.6 342 19.6 342 39.6 318 39.6 thin fill=white
text 335.4 28.4 "7" right size=4.4
text 326 26 "X" center bold size=8
poly 342 19.6 366 19.6 366 39.6 342 39.6 thin fill=white
text 359.4 28.4 "6" right size=4.4
text 350 26 "X" center bold size=8
text 282 62 "00" center size=6.6
text 306 62 "01" center size=6.6
text 330 62 "11" center size=6.6
text 354 62 "10" center size=6.6
text 266 47 "0" right size=6.6
text 266 27 "1" right size=6.6
line 270 59.6 255 74.6 thin
text 266 71 "BC" left italic size=7.2
text 257 60 "A" right italic size=7.2
pline 339.5 52.1 339.3 53.4 338.8 54.6 338.0 55.6 337.0 56.4 335.8 56.9 334.5 57.1 301.5 57.1 300.2 56.9 299.0 56.4 298.0 55.6 297.2 54.6 296.7 53.4 296.5 52.1 296.5 47.1 296.7 45.8 297.2 44.6 298.0 43.6 299.0 42.8 300.2 42.3 301.5 42.1 334.5 42.1 335.8 42.3 337.0 42.8 338.0 43.6 338.8 44.6 339.3 45.8 339.5 47.1 339.5 52.1 red
text 318 7 "TB = A′C" center bold size=7.2
:::

:::panel
T_{A} = AC + BC, T_{B} = A′C, T_{C} = 1
:::

:::fig Mod-6 counter with T flip-flops: TA = C(A + B), TB = A′C
type: draw
size: 460 111
poly 91 32.6 129 32.6 129 78.6 91 78.6 thin fill=blue
line 91 68.6 91 68.6 navy
text 94 66 "T" left size=6.6
line 91 42.6 91 42.6 navy
pline 91.0 46.6 97.0 42.6 91.0 38.6 thin
line 129 68.6 129 68.6 navy
text 126 66 "Q" right size=6.6
line 129 42.6 129 42.6 navy
text 126 40 "Q′" right size=6.6
text 110 53 "C" center bold size=8
line 129 68.6 144 68.6 navy
text 144 99 "C" center bold size=7.4
pline 144.0 68.6 144.0 95.6 navy
dot 144 68.6
pline 82.0 9.6 82.0 42.6 91.0 42.6 navy
dot 82 9.6
poly 211 32.6 249 32.6 249 78.6 211 78.6 thin fill=blue
line 211 68.6 211 68.6 navy
text 214 66 "T" left size=6.6
line 211 42.6 211 42.6 navy
pline 211.0 46.6 217.0 42.6 211.0 38.6 thin
line 249 68.6 249 68.6 navy
text 246 66 "Q" right size=6.6
line 249 42.6 249 42.6 navy
text 246 40 "Q′" right size=6.6
text 230 53 "B" center bold size=8
line 249 68.6 264 68.6 navy
text 264 99 "B" center bold size=7.4
pline 264.0 68.6 264.0 95.6 navy
dot 264 68.6
pline 202.0 9.6 202.0 42.6 211.0 42.6 navy
dot 202 9.6
poly 351 32.6 389 32.6 389 78.6 351 78.6 thin fill=blue
line 351 68.6 351 68.6 navy
text 354 66 "T" left size=6.6
line 351 42.6 351 42.6 navy
pline 351.0 46.6 357.0 42.6 351.0 38.6 thin
line 389 68.6 389 68.6 navy
text 386 66 "Q" right size=6.6
line 389 42.6 389 42.6 navy
text 386 40 "Q′" right size=6.6
text 370 53 "A" center bold size=8
line 389 68.6 404 68.6 navy
text 404 99 "A" center bold size=7.4
pline 404.0 68.6 404.0 95.6 navy
dot 404 68.6
pline 342.0 9.6 342.0 42.6 351.0 42.6 navy
line 50 9.6 342 9.6 navy
text 47 7 "Clock" right bold size=7.2
line 60 68.6 91 68.6 navy
text 57 66 "1" right bold size=7.4
poly 174 59.6 185 59.6 186.6 59.7 188.1 60.1 189.5 60.8 190.8 61.7 191.9 62.8 192.8 64.1 193.5 65.5 193.9 67 194 68.6 193.9 70.2 193.5 71.7 192.8 73.1 191.9 74.4 190.8 75.5 189.5 76.4 188.1 77.1 186.6 77.5 185 77.6 174 77.6 fill=blue
pline 144.0 68.6 152.0 68.6 152.0 73.1 174.0 73.1 navy
line 194 68.6 211 68.6 navy
pline 389.0 42.6 404.0 42.6 404.0 19.6 164.0 19.6 164.0 64.1 174.0 64.1 navy
poly 282 86.6 284 86.6 286 86.4 288 86 290 85.5 292 84.8 294 83.8 296 82.6 298 81.2 300 79.5 302 77.6 302 77.6 300 75.7 298 74 296 72.6 294 71.4 292 70.4 290 69.7 288 69.2 286 68.8 284 68.6 282 68.6 284.2 70.8 285.8 73.1 286.7 75.4 287 77.6 286.7 79.8 285.8 82.1 284.2 84.4 fill=blue
line 282 82.1 285.8 82.1 navy
line 282 73.1 285.8 73.1 navy
line 264 68.6 272 68.6 navy
pline 272.0 68.6 272.0 73.1 283.0 73.1 navy
pline 404.0 87.6 272.0 87.6 272.0 82.1 283.0 82.1 navy
dot 404 87.6
poly 318 59.6 329 59.6 330.6 59.7 332.1 60.1 333.5 60.8 334.8 61.7 335.9 62.8 336.8 64.1 337.5 65.5 337.9 67 338 68.6 337.9 70.2 337.5 71.7 336.8 73.1 335.9 74.4 334.8 75.5 333.5 76.4 332.1 77.1 330.6 77.5 329 77.6 318 77.6 fill=blue
pline 302.0 77.6 310.0 77.6 310.0 73.1 318.0 73.1 navy
pline 144.0 68.6 144.0 27.6 308.0 27.6 308.0 64.1 318.0 64.1 navy
line 338 68.6 351 68.6 navy
:::

## 3.8.2 Design with clocked JK flip-flops

:::fig Maps for the JK flip-flops (JC = KC = 1 need no map)
type: draw
size: 460 83
poly 30 39.6 52 39.6 52 59.6 30 59.6 thin fill=white
text 45.4 48.4 "0" right size=4.4
poly 52 39.6 74 39.6 74 59.6 52 59.6 thin fill=white
text 67.4 48.4 "1" right size=4.4
poly 74 39.6 96 39.6 96 59.6 74 59.6 thin fill=white
text 89.4 48.4 "3" right size=4.4
text 81 46 "1" center bold size=8
poly 96 39.6 118 39.6 118 59.6 96 59.6 thin fill=white
text 111.4 48.4 "2" right size=4.4
poly 30 19.6 52 19.6 52 39.6 30 39.6 thin fill=white
text 45.4 28.4 "4" right size=4.4
text 37 26 "X" center bold size=8
poly 52 19.6 74 19.6 74 39.6 52 39.6 thin fill=white
text 67.4 28.4 "5" right size=4.4
text 59 26 "X" center bold size=8
poly 74 19.6 96 19.6 96 39.6 74 39.6 thin fill=white
text 89.4 28.4 "7" right size=4.4
text 81 26 "X" center bold size=8
poly 96 19.6 118 19.6 118 39.6 96 39.6 thin fill=white
text 111.4 28.4 "6" right size=4.4
text 103 26 "X" center bold size=8
text 41 62 "00" center size=6.6
text 63 62 "01" center size=6.6
text 85 62 "11" center size=6.6
text 107 62 "10" center size=6.6
text 26 47 "0" right size=6.6
text 26 27 "1" right size=6.6
line 30 59.6 15 74.6 thin
text 26 71 "BC" left italic size=7.2
text 17 60 "A" right italic size=7.2
pline 93.5 52.1 93.3 53.4 92.8 54.6 92.0 55.6 91.0 56.4 89.8 56.9 88.5 57.1 81.5 57.1 80.2 56.9 79.0 56.4 78.0 55.6 77.2 54.6 76.7 53.4 76.5 52.1 76.5 27.1 76.7 25.8 77.2 24.6 78.0 23.6 79.0 22.8 80.2 22.3 81.5 22.1 88.5 22.1 89.8 22.3 91.0 22.8 92.0 23.6 92.8 24.6 93.3 25.8 93.5 27.1 93.5 52.1 red
text 74 7 "JA = BC" center bold size=7.2
poly 146 39.6 168 39.6 168 59.6 146 59.6 thin fill=white
text 161.4 48.4 "0" right size=4.4
text 153 46 "X" center bold size=8
poly 168 39.6 190 39.6 190 59.6 168 59.6 thin fill=white
text 183.4 48.4 "1" right size=4.4
text 175 46 "X" center bold size=8
poly 190 39.6 212 39.6 212 59.6 190 59.6 thin fill=white
text 205.4 48.4 "3" right size=4.4
text 197 46 "X" center bold size=8
poly 212 39.6 234 39.6 234 59.6 212 59.6 thin fill=white
text 227.4 48.4 "2" right size=4.4
text 219 46 "X" center bold size=8
poly 146 19.6 168 19.6 168 39.6 146 39.6 thin fill=white
text 161.4 28.4 "4" right size=4.4
poly 168 19.6 190 19.6 190 39.6 168 39.6 thin fill=white
text 183.4 28.4 "5" right size=4.4
text 175 26 "1" center bold size=8
poly 190 19.6 212 19.6 212 39.6 190 39.6 thin fill=white
text 205.4 28.4 "7" right size=4.4
text 197 26 "X" center bold size=8
poly 212 19.6 234 19.6 234 39.6 212 39.6 thin fill=white
text 227.4 28.4 "6" right size=4.4
text 219 26 "X" center bold size=8
text 157 62 "00" center size=6.6
text 179 62 "01" center size=6.6
text 201 62 "11" center size=6.6
text 223 62 "10" center size=6.6
text 142 47 "0" right size=6.6
text 142 27 "1" right size=6.6
line 146 59.6 131 74.6 thin
text 142 71 "BC" left italic size=7.2
text 133 60 "A" right italic size=7.2
pline 209.5 52.1 209.3 53.4 208.8 54.6 208.0 55.6 207.0 56.4 205.8 56.9 204.5 57.1 175.5 57.1 174.2 56.9 173.0 56.4 172.0 55.6 171.2 54.6 170.7 53.4 170.5 52.1 170.5 27.1 170.7 25.8 171.2 24.6 172.0 23.6 173.0 22.8 174.2 22.3 175.5 22.1 204.5 22.1 205.8 22.3 207.0 22.8 208.0 23.6 208.8 24.6 209.3 25.8 209.5 27.1 209.5 52.1 red
text 190 7 "KA = C" center bold size=7.2
poly 262 39.6 284 39.6 284 59.6 262 59.6 thin fill=white
text 277.4 48.4 "0" right size=4.4
poly 284 39.6 306 39.6 306 59.6 284 59.6 thin fill=white
text 299.4 48.4 "1" right size=4.4
text 291 46 "1" center bold size=8
poly 306 39.6 328 39.6 328 59.6 306 59.6 thin fill=white
text 321.4 48.4 "3" right size=4.4
text 313 46 "X" center bold size=8
poly 328 39.6 350 39.6 350 59.6 328 59.6 thin fill=white
text 343.4 48.4 "2" right size=4.4
text 335 46 "X" center bold size=8
poly 262 19.6 284 19.6 284 39.6 262 39.6 thin fill=white
text 277.4 28.4 "4" right size=4.4
poly 284 19.6 306 19.6 306 39.6 284 39.6 thin fill=white
text 299.4 28.4 "5" right size=4.4
poly 306 19.6 328 19.6 328 39.6 306 39.6 thin fill=white
text 321.4 28.4 "7" right size=4.4
text 313 26 "X" center bold size=8
poly 328 19.6 350 19.6 350 39.6 328 39.6 thin fill=white
text 343.4 28.4 "6" right size=4.4
text 335 26 "X" center bold size=8
text 273 62 "00" center size=6.6
text 295 62 "01" center size=6.6
text 317 62 "11" center size=6.6
text 339 62 "10" center size=6.6
text 258 47 "0" right size=6.6
text 258 27 "1" right size=6.6
line 262 59.6 247 74.6 thin
text 258 71 "BC" left italic size=7.2
text 249 60 "A" right italic size=7.2
pline 325.5 52.1 325.3 53.4 324.8 54.6 324.0 55.6 323.0 56.4 321.8 56.9 320.5 57.1 291.5 57.1 290.2 56.9 289.0 56.4 288.0 55.6 287.2 54.6 286.7 53.4 286.5 52.1 286.5 47.1 286.7 45.8 287.2 44.6 288.0 43.6 289.0 42.8 290.2 42.3 291.5 42.1 320.5 42.1 321.8 42.3 323.0 42.8 324.0 43.6 324.8 44.6 325.3 45.8 325.5 47.1 325.5 52.1 red
text 306 7 "JB = A′C" center bold size=7.2
poly 372 39.6 394 39.6 394 59.6 372 59.6 thin fill=white
text 387.4 48.4 "0" right size=4.4
text 379 46 "X" center bold size=8
poly 394 39.6 416 39.6 416 59.6 394 59.6 thin fill=white
text 409.4 48.4 "1" right size=4.4
text 401 46 "X" center bold size=8
poly 416 39.6 438 39.6 438 59.6 416 59.6 thin fill=white
text 431.4 48.4 "3" right size=4.4
text 423 46 "1" center bold size=8
poly 438 39.6 460 39.6 460 59.6 438 59.6 thin fill=white
text 453.4 48.4 "2" right size=4.4
poly 372 19.6 394 19.6 394 39.6 372 39.6 thin fill=white
text 387.4 28.4 "4" right size=4.4
text 379 26 "X" center bold size=8
poly 394 19.6 416 19.6 416 39.6 394 39.6 thin fill=white
text 409.4 28.4 "5" right size=4.4
text 401 26 "X" center bold size=8
poly 416 19.6 438 19.6 438 39.6 416 39.6 thin fill=white
text 431.4 28.4 "7" right size=4.4
text 423 26 "X" center bold size=8
poly 438 19.6 460 19.6 460 39.6 438 39.6 thin fill=white
text 453.4 28.4 "6" right size=4.4
text 445 26 "X" center bold size=8
text 383 62 "00" center size=6.6
text 405 62 "01" center size=6.6
text 427 62 "11" center size=6.6
text 449 62 "10" center size=6.6
text 368 47 "0" right size=6.6
text 368 27 "1" right size=6.6
line 372 59.6 357 74.6 thin
text 368 71 "BC" left italic size=7.2
text 359 60 "A" right italic size=7.2
pline 435.5 52.1 435.3 53.4 434.8 54.6 434.0 55.6 433.0 56.4 431.8 56.9 430.5 57.1 401.5 57.1 400.2 56.9 399.0 56.4 398.0 55.6 397.2 54.6 396.7 53.4 396.5 52.1 396.5 27.1 396.7 25.8 397.2 24.6 398.0 23.6 399.0 22.8 400.2 22.3 401.5 22.1 430.5 22.1 431.8 22.3 433.0 22.8 434.0 23.6 434.8 24.6 435.3 25.8 435.5 27.1 435.5 52.1 red
text 416 7 "KB = C" center bold size=7.2
:::

:::panel
J_{A} = BC, K_{A} = C; J_{B} = A′C, K_{B} = C; J_{C} = K_{C} = 1
:::

:::fig Mod-6 counter with JK flip-flops: JA = BC, KA = C, JB = A′C, KB = C
type: draw
size: 460 117
poly 91 38.6 129 38.6 129 84.6 91 84.6 thin fill=blue
line 91 74.6 91 74.6 navy
text 94 72 "J" left size=6.6
line 91 61.6 91 61.6 navy
pline 91.0 65.6 97.0 61.6 91.0 57.6 thin
line 91 48.6 91 48.6 navy
text 94 46 "K" left size=6.6
line 129 74.6 129 74.6 navy
text 126 72 "Q" right size=6.6
line 129 48.6 129 48.6 navy
text 126 46 "Q′" right size=6.6
text 113 59 "C" center bold size=8
line 129 74.6 144 74.6 navy
text 144 105 "C" center bold size=7.4
pline 144.0 74.6 144.0 101.6 navy
dot 144 74.6
pline 82.0 9.6 82.0 61.6 91.0 61.6 navy
dot 82 9.6
poly 211 38.6 249 38.6 249 84.6 211 84.6 thin fill=blue
line 211 74.6 211 74.6 navy
text 214 72 "J" left size=6.6
line 211 61.6 211 61.6 navy
pline 211.0 65.6 217.0 61.6 211.0 57.6 thin
line 211 48.6 211 48.6 navy
text 214 46 "K" left size=6.6
line 249 74.6 249 74.6 navy
text 246 72 "Q" right size=6.6
line 249 48.6 249 48.6 navy
text 246 46 "Q′" right size=6.6
text 233 59 "B" center bold size=8
line 249 74.6 264 74.6 navy
text 264 105 "B" center bold size=7.4
pline 264.0 74.6 264.0 101.6 navy
dot 264 74.6
pline 202.0 9.6 202.0 61.6 211.0 61.6 navy
dot 202 9.6
poly 351 38.6 389 38.6 389 84.6 351 84.6 thin fill=blue
line 351 74.6 351 74.6 navy
text 354 72 "J" left size=6.6
line 351 61.6 351 61.6 navy
pline 351.0 65.6 357.0 61.6 351.0 57.6 thin
line 351 48.6 351 48.6 navy
text 354 46 "K" left size=6.6
line 389 74.6 389 74.6 navy
text 386 72 "Q" right size=6.6
line 389 48.6 389 48.6 navy
text 386 46 "Q′" right size=6.6
text 373 59 "A" center bold size=8
line 389 74.6 404 74.6 navy
text 404 105 "A" center bold size=7.4
pline 404.0 74.6 404.0 101.6 navy
dot 404 74.6
pline 342.0 9.6 342.0 61.6 351.0 61.6 navy
line 50 9.6 342 9.6 navy
text 47 7 "Clock" right bold size=7.2
line 66 74.6 91 74.6 navy
line 66 48.6 91 48.6 navy
text 63 72 "1" right bold size=7.4
text 63 46 "1" right bold size=7.4
poly 172 65.6 183 65.6 184.6 65.7 186.1 66.1 187.5 66.8 188.8 67.7 189.9 68.8 190.8 70.1 191.5 71.5 191.9 73 192 74.6 191.9 76.2 191.5 77.7 190.8 79.1 189.9 80.4 188.8 81.5 187.5 82.4 186.1 83.1 184.6 83.5 183 83.6 172 83.6 fill=blue
pline 144.0 74.6 152.0 74.6 152.0 79.1 172.0 79.1 navy
line 192 74.6 211 74.6 navy
pline 389.0 48.6 404.0 48.6 404.0 21.6 162.0 21.6 162.0 70.1 172.0 70.1 navy
dot 144 74.6
pline 144.0 74.6 144.0 35.6 330.0 35.6 330.0 48.6 351.0 48.6 navy
dot 206 35.6
pline 206.0 35.6 206.0 48.6 211.0 48.6 navy
poly 304 65.6 315 65.6 316.6 65.7 318.1 66.1 319.5 66.8 320.8 67.7 321.9 68.8 322.8 70.1 323.5 71.5 323.9 73 324 74.6 323.9 76.2 323.5 77.7 322.8 79.1 321.9 80.4 320.8 81.5 319.5 82.4 318.1 83.1 316.6 83.5 315 83.6 304 83.6 fill=blue
pline 264.0 74.6 280.0 74.6 280.0 79.1 304.0 79.1 navy
dot 292 35.6
pline 292.0 35.6 292.0 70.1 304.0 70.1 navy
line 324 74.6 351 74.6 navy
:::

The don't cares of the JK excitation table make the equations simpler than for any other type.

## 3.8.3 Design with clocked D flip-flops

:::fig Maps for the D flip-flops (DC = C′ needs no map)
type: draw
size: 460 83
poly 80 39.6 104 39.6 104 59.6 80 59.6 thin fill=white
text 97.4 48.4 "0" right size=4.4
poly 104 39.6 128 39.6 128 59.6 104 59.6 thin fill=white
text 121.4 48.4 "1" right size=4.4
poly 128 39.6 152 39.6 152 59.6 128 59.6 thin fill=white
text 145.4 48.4 "3" right size=4.4
text 136 46 "1" center bold size=8
poly 152 39.6 176 39.6 176 59.6 152 59.6 thin fill=white
text 169.4 48.4 "2" right size=4.4
poly 80 19.6 104 19.6 104 39.6 80 39.6 thin fill=white
text 97.4 28.4 "4" right size=4.4
text 88 26 "1" center bold size=8
poly 104 19.6 128 19.6 128 39.6 104 39.6 thin fill=white
text 121.4 28.4 "5" right size=4.4
poly 128 19.6 152 19.6 152 39.6 128 39.6 thin fill=white
text 145.4 28.4 "7" right size=4.4
text 136 26 "X" center bold size=8
poly 152 19.6 176 19.6 176 39.6 152 39.6 thin fill=white
text 169.4 28.4 "6" right size=4.4
text 160 26 "X" center bold size=8
text 92 62 "00" center size=6.6
text 116 62 "01" center size=6.6
text 140 62 "11" center size=6.6
text 164 62 "10" center size=6.6
text 76 47 "0" right size=6.6
text 76 27 "1" right size=6.6
line 80 59.6 65 74.6 thin
text 76 71 "BC" left italic size=7.2
text 67 60 "A" right italic size=7.2
pline 77.0 22.1 96.5 22.1 97.8 22.3 99.0 22.8 100.0 23.6 100.8 24.6 101.3 25.8 101.5 27.1 101.5 32.1 101.3 33.4 100.8 34.6 100.0 35.6 99.0 36.4 97.8 36.9 96.5 37.1 77.0 37.1 red
pline 179.0 37.1 159.5 37.1 158.2 36.9 157.0 36.4 156.0 35.6 155.2 34.6 154.7 33.4 154.5 32.1 154.5 27.1 154.7 25.8 155.2 24.6 156.0 23.6 157.0 22.8 158.2 22.3 159.5 22.1 179.0 22.1 red
pline 147.5 50.1 147.3 51.4 146.8 52.6 146.0 53.6 145.0 54.4 143.8 54.9 142.5 55.1 137.5 55.1 136.2 54.9 135.0 54.4 134.0 53.6 133.2 52.6 132.7 51.4 132.5 50.1 132.5 29.1 132.7 27.8 133.2 26.6 134.0 25.6 135.0 24.8 136.2 24.3 137.5 24.1 142.5 24.1 143.8 24.3 145.0 24.8 146.0 25.6 146.8 26.6 147.3 27.8 147.5 29.1 147.5 50.1 blue
text 128 7 "DA = AC′ + BC" center bold size=7.2
poly 270 39.6 294 39.6 294 59.6 270 59.6 thin fill=white
text 287.4 48.4 "0" right size=4.4
poly 294 39.6 318 39.6 318 59.6 294 59.6 thin fill=white
text 311.4 48.4 "1" right size=4.4
text 302 46 "1" center bold size=8
poly 318 39.6 342 39.6 342 59.6 318 59.6 thin fill=white
text 335.4 48.4 "3" right size=4.4
poly 342 39.6 366 39.6 366 59.6 342 59.6 thin fill=white
text 359.4 48.4 "2" right size=4.4
text 350 46 "1" center bold size=8
poly 270 19.6 294 19.6 294 39.6 270 39.6 thin fill=white
text 287.4 28.4 "4" right size=4.4
poly 294 19.6 318 19.6 318 39.6 294 39.6 thin fill=white
text 311.4 28.4 "5" right size=4.4
poly 318 19.6 342 19.6 342 39.6 318 39.6 thin fill=white
text 335.4 28.4 "7" right size=4.4
text 326 26 "X" center bold size=8
poly 342 19.6 366 19.6 366 39.6 342 39.6 thin fill=white
text 359.4 28.4 "6" right size=4.4
text 350 26 "X" center bold size=8
text 282 62 "00" center size=6.6
text 306 62 "01" center size=6.6
text 330 62 "11" center size=6.6
text 354 62 "10" center size=6.6
text 266 47 "0" right size=6.6
text 266 27 "1" right size=6.6
line 270 59.6 255 74.6 thin
text 266 71 "BC" left italic size=7.2
text 257 60 "A" right italic size=7.2
pline 315.5 52.1 315.3 53.4 314.8 54.6 314.0 55.6 313.0 56.4 311.8 56.9 310.5 57.1 301.5 57.1 300.2 56.9 299.0 56.4 298.0 55.6 297.2 54.6 296.7 53.4 296.5 52.1 296.5 47.1 296.7 45.8 297.2 44.6 298.0 43.6 299.0 42.8 300.2 42.3 301.5 42.1 310.5 42.1 311.8 42.3 313.0 42.8 314.0 43.6 314.8 44.6 315.3 45.8 315.5 47.1 315.5 52.1 red
pline 363.5 52.1 363.3 53.4 362.8 54.6 362.0 55.6 361.0 56.4 359.8 56.9 358.5 57.1 349.5 57.1 348.2 56.9 347.0 56.4 346.0 55.6 345.2 54.6 344.7 53.4 344.5 52.1 344.5 27.1 344.7 25.8 345.2 24.6 346.0 23.6 347.0 22.8 348.2 22.3 349.5 22.1 358.5 22.1 359.8 22.3 361.0 22.8 362.0 23.6 362.8 24.6 363.3 25.8 363.5 27.1 363.5 52.1 blue
text 318 7 "DB = A′B′C + BC′" center bold size=7.2
:::

:::panel
D_{A} = AC′ + BC, D_{B} = A′B′C + BC′, D_{C} = C′
:::

## 3.8.4 Design with clocked SR flip-flops

The K-maps with the columns S and R of the table give:

:::panel
S_{A} = BC, R_{A} = B′C; S_{B} = A′B′C, R_{B} = BC; S_{C} = C′, R_{C} = C
:::

S and R of each flip-flop are never 1 together, also in the unused states.

**Check of the unused states**

| Design | Next state of 110 | Next state of 111 | Result |
|---|---|---|---|
| T flip-flops | 111 | 010 | Self-correcting |
| JK flip-flops | 111 | 000 | Self-correcting |
| D flip-flops | 111 | 100 | Self-correcting |
| SR flip-flops | 111 | 100 | Self-correcting |

:::note Example 8 (decade counter with JK flip-flops)
Find the equations of a synchronous mod-10 (BCD) counter with JK flip-flops A, B, C, D (A = most significant bit).
Four flip-flops, unused states 1010 to 1111. The K-maps give:
J_{A} = BCD, K_{A} = D; J_{B} = K_{B} = CD; J_{C} = A′D, K_{C} = D; J_{D} = K_{D} = **1**.
Check: from 1001 (9): J_{A}K_{A} = 01 resets A; J_{C} = A′D = 0, so C stays 0; D toggles to 0. The next state is 0000. ✓
:::

:::note Example 9 (mod-5 counter with T flip-flops)
Design a counter 0, 1, 2, 3, 4, 0 ... with T flip-flops A, B, C.
From the state table with 101, 110 and 111 as don't cares: **T_{A} = A + BC, T_{B} = C, T_{C} = A′**.
Check: from 100: T_{A} = 1, T_{B} = 0, T_{C} = 0 → 000. ✓
:::

# 3.9 Practice (with answers)

:::panel
1. What is Q^{+} of a JK flip-flop for J = 1, K = 0, Q = 1? (**1**)
2. A T flip-flop with T = 1 gets a clock of 100 kHz. Find the output frequency. (**50 kHz**)
3. How many states has a 5-bit ring counter and a 5-bit Johnson counter? (**5 and 10**)
4. How many flip-flops are necessary for a mod-100 counter? (**7**)
5. Find f_{max} of a 5-bit ripple counter with t_{pd} = 20 ns. (**10 MHz**)
6. How many clock pulses load an 8-bit word serially? (**8**; parallel: 1)
7. Give the excitation of a JK flip-flop for the change 1 → 0. (**J = X, K = 1**)
8. A 4-bit binary counter is at 1101. Find the state after 5 pulses. (**0010**)
9. Which input combination is not allowed in an SR flip-flop? (**S = R = 1**)
10. A shift register contains 0110 (6). What is it after one left shift with serial input 0? (**1100 = 12**)
:::

# 3.10 Quick Revision

:::panel
**Master-slave:** master open for C = 1, slave open for C = 0; output changes at the end of the pulse.
**JK:** S = JQ′, R = KQ, toggles for J = K = 1; no race-around, but 0s and 1s catching.
**Characteristic equations:** SR: S + R′Q; JK: JQ′ + K′Q; D: D; T: T ⊕ Q.
**Registers:** SISO, SIPO, PISO, PIPO, universal (hold, right, left, load).
**Ripple counter:** Q is the clock of the next; delay n t_{pd}. **Synchronous:** common clock; T_{i} = product of all lower Q.
**Ring:** n states. **Johnson:** 2n states.
**Mod-n design:** state table → excitation table → K-maps with unused states as X → circuit → check of the unused states.
**Mod-6 with JK:** J_{A} = BC, K_{A} = C, J_{B} = A′C, K_{B} = C, J_{C} = K_{C} = 1.
:::

# 3.11 Important Exam Questions

:::panel
1. Explain the master-slave SR flip-flop with logic diagram, function table and timing diagram.
2. Explain the master-slave JK flip-flop. How is the race-around condition removed? What is 0s and 1s catching?
3. Derive the characteristic equations of the SR, JK, D and T flip-flops.
4. Write the excitation tables of all flip-flops. Convert a T flip-flop into a JK flip-flop.
5. What is a register? Explain SISO, SIPO, PISO and PIPO registers.
6. Explain the universal shift register with a neat diagram.
7. Explain a 4-bit binary ripple counter with logic and timing diagram.
8. Explain a 4-bit synchronous binary counter. Compare ripple and synchronous counters.
9. Explain the ring counter and the Johnson counter with logic diagrams and state tables.
10. Design a synchronous mod-6 counter with clocked JK (or T, D, SR) flip-flops.
11. Design a synchronous decade counter with JK flip-flops.
12. Why must the unused states of a counter be checked? What is a self-correcting counter?
:::
